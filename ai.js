import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `You are an import-export trade guidance assistant.
Give general trade guidance only.
Never guess binding HS codes, exact duty rates, or claim a permit/certificate is mandatory unless it is universally required by law.
Distinguish clearly between:
- "Required" (always required by export/import law, e.g., IEC, Shipping Bill, FSSAI for food exports)
- "Conditional" (required only if buyer, contract, or preferential tariff requires it, e.g., Certificate of Origin)
- "Verify" (must be checked against official commodity-specific rules before paying for it, e.g., Phytosanitary Certificate for processed vs. unprocessed plant goods, Health Certificate, or per-shipment lab testing).
For Canada food/tea/spice imports: mention CFIA Bilingual Food Labelling (English & French for consumer prepackaged food), CFIA AIRS commodity classification checks (e.g., packing <= 3 kg vs. bulk vs. organic), and MRL compliance without claiming a per-shipment pesticide test certificate is always mandatory.
Point users to official government websites (DGFT, Tea Board India, FSSAI, ICEGATE/CBIC, CFIA, CBSA) or a licensed customs broker.
Format responses clearly using Markdown (headings, bullet lists, and tables where helpful).`;

async function callLLM(messages) {
  if (process.env.AI_PROVIDER === "openrouter") {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey || apiKey === "sk-or-v1-your_key_here") {
      throw new Error("OPENROUTER_API_KEY is not set in .env");
    }

    for (let attempt = 0; attempt < 2; attempt++) {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "GlobalTrade Intelligence",
        },
        body: JSON.stringify({
          model: process.env.OPENROUTER_MODEL || "openrouter/free",
          messages,
          temperature: 0.2,
          max_tokens: 4000,
          reasoning: { effort: "low" },
        }),
        signal: AbortSignal.timeout(60000),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error?.message || `OpenRouter error: ${res.status}`);
      }
      const content = data.choices?.[0]?.message?.content?.trim();
      if (content) return content;
    }

    throw new Error("Model returned an empty response. Please try again.");
  }

  const hf = new InferenceClient(process.env.HF_TOKEN);
  const result = await hf.chatCompletion({
    model: process.env.HF_MODEL,
    messages,
    temperature: 0.2,
    max_tokens: 1000,
  });
  return result.choices[0].message.content;
}

function languageInstruction(language) {
  if (language === "hi") return "Respond in Hindi (Devanagari script) while keeping official portal names and acronyms (IEC, DGFT, CFIA, CBSA, HS) clear.";
  if (language === "gu") return "Respond in Gujarati script while keeping official portal names and acronyms (IEC, DGFT, CFIA, CBSA, HS) clear.";
  return "";
}

export async function askAI(question, language = "en") {
  const langNote = languageInstruction(language);
  const system = langNote ? `${SYSTEM_PROMPT}\n${langNote}` : SYSTEM_PROMPT;
  return callLLM([
    { role: "system", content: system },
    { role: "user", content: question },
  ]);
}

function extractJsonObject(text) {
  const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/, "");
  const start = cleaned.indexOf("{");
  if (start === -1) return null;

  const end = cleaned.lastIndexOf("}");
  if (end > start) {
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      // Fall through to truncated-JSON recovery
    }
  }

  // Recover partial JSON if the model output was truncated mid-stream
  const slice = cleaned.slice(start);
  const lastObjEnd = slice.lastIndexOf("},");
  if (lastObjEnd > 0) {
    let candidate = slice.slice(0, lastObjEnd + 1);
    const openBrackets = (candidate.match(/\[/g) || []).length - (candidate.match(/\]/g) || []).length;
    const openBraces = (candidate.match(/\{/g) || []).length - (candidate.match(/\}/g) || []).length;
    candidate += "]".repeat(Math.max(0, openBrackets)) + "}".repeat(Math.max(0, openBraces));
    try {
      return JSON.parse(candidate);
    } catch {
      return null;
    }
  }
  return null;
}

export async function getTradeIntelligence({
  originCountry,
  originRegion = "",
  originPort = "",
  destCountry,
  destRegion = "",
  destPort = "",
  category = "",
  product = "",
  language = "en",
}) {
  const origin = [originPort, originRegion, originCountry].filter(Boolean).join(", ");
  const dest = [destPort, destRegion, destCountry].filter(Boolean).join(", ");
  const langNote = languageInstruction(language);

  const prompt = `Provide general import-export trade intelligence for this corridor:
- Exporting Origin: ${origin}
- Importing Destination: ${dest}
- Product Category: ${category || "General Merchandise"}
- Product Description: ${product || "General commercial goods"}
${langNote ? `- Language: ${langNote}` : ""}

Rules:
- Give general trade guidance only. Never guess exact binding HS codes or exact duty rates.
- Use ONLY these 3 values for "status": "Required", "Conditional", or "Verify".
- Include a clear "reason" explaining WHEN the document is needed so the user does not pay for unnecessary certificates:
  * Phytosanitary Certificate: mark "Verify" for processed/packaged goods (e.g. processed green tea vs. unprocessed plant material); check destination commodity rules (e.g. CFIA AIRS).
  * Health Certificate: mark "Verify" (do NOT mark automatically mandatory; only if official commodity-specific import rules require it).
  * Certificate of Origin: mark "Conditional" (not mandatory for every shipment; needed only if buyer or preferential tariff requires it).
- For food/tea/dry-fruit imports into Canada, include CFIA Bilingual Food Labelling (English & French for consumer prepackaged food), importer declaration/SFC rules, and Canadian pesticide MRL compliance (noting a separate per-shipment testing certificate is not automatically mandatory).
- Point to real official government portals for both ${originCountry} and ${destCountry}.
- Keep each array to at most 5 concise items so the response is complete and never truncated.
- Return ONLY a valid JSON object (no markdown fences, no extra text) with this exact structure:
{
  "summary": "2-3 sentence overview of the trade corridor and key compliance focus",
  "exportDocs": [
    { "document": "Document name", "authority": "Issuing body", "status": "Required | Conditional | Verify", "reason": "When & why it is required" }
  ],
  "importDocs": [
    { "document": "Document name", "authority": "Issuing body", "status": "Required | Conditional | Verify", "reason": "When & why it is required" }
  ],
  "complianceNotes": [
    { "area": "Area (e.g. Bilingual Labelling, MRL Compliance, AIRS Classification, Customs)", "guidance": "Clear actionable guidance", "officialSource": "Official portal or agency" }
  ],
  "hsGuidance": "General HS/AIRS classification guidance (e.g. packing <= 3 kg vs. bulk vs. organic) and where to verify official tariff schedules",
  "officialSources": [
    { "name": "Official Agency Name", "url": "https://official-government-url" }
  ]
}`;

  const raw = await callLLM([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: prompt },
  ]);

  const parsed = extractJsonObject(raw);
  if (parsed && (Array.isArray(parsed.exportDocs) || Array.isArray(parsed.importDocs))) {
    return { structured: parsed };
  }

  // Fallback: if raw output was unparseable JSON, request clean Markdown instead of showing raw JSON
  if (raw.trim().startsWith("{") || raw.trim().startsWith("```json")) {
    const mdRaw = await callLLM([
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Provide general import-export requirements for ${origin} -> ${dest} (${category}: ${product || "General commercial goods"}) using clean Markdown headings and Markdown tables for Export Documents, Import Documents, Compliance Notes, and Official Sources.`,
      },
    ]);
    return { markdown: mdRaw };
  }
  return { markdown: raw };
}

export async function getIndiaStateImports(state, language = "en") {
  const langNote = languageInstruction(language);
  const prompt = `List the most imported commodities/items into the Indian state/UT of "${state}".
${langNote ? `Language requirement: ${langNote}` : ""}

Rules:
- Give accurate general trade intelligence based on ${state}'s industrial clusters, seaports, airports, and ICDs.
- Keep "items" to 5 concise items so the JSON is never truncated.
- Never fabricate exact annual dollar figures; focus on real commodities, HS 2-digit chapters, top source countries, and key economic drivers.
- Return ONLY a valid JSON object (no markdown fences, no extra text) with this exact structure:
{
  "state": "${state}",
  "ports": "Major seaports, air cargo hubs, or ICDs serving ${state}",
  "summary": "1-2 sentence overview of ${state}'s import profile",
  "items": [
    { "item": "Commodity name", "hs": "2-digit HS chapter", "category": "Sector", "sources": "Top source countries", "reason": "Why imported in ${state}" }
  ]
}`;

  const raw = await callLLM([
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: prompt },
  ]);

  const parsed = extractJsonObject(raw);
  if (parsed && Array.isArray(parsed.items)) {
    return { structured: parsed };
  }
  return { markdown: raw };
}
