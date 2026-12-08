import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { askAI, getTradeIntelligence, getIndiaStateImports } from "./ai.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(express.json({ limit: "32kb" }));
app.use((err, req, res, next) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  next(err);
});

const rateBuckets = new Map();
function rateLimit(req, res, next) {
  const key = req.ip || "unknown";
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 30;
  const entry = rateBuckets.get(key);

  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return next();
  }
  if (entry.count >= maxRequests) {
    return res.status(429).json({ error: "Too many requests. Please wait a minute and try again." });
  }
  entry.count += 1;
  next();
}

app.use(
  express.static(path.join(__dirname, "public"), {
    setHeaders(res, filePath) {
      if (filePath.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      }
    },
  })
);

app.get("/api/health", (req, res) => {
  const provider = process.env.AI_PROVIDER === "openrouter" ? "openrouter" : "hf";
  res.json({ status: "ok", provider, uptime: Math.floor(process.uptime()) });
});

app.post("/api/chat", rateLimit, async (req, res) => {
  const { question, language } = req.body || {};

  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "question is required" });
  }

  try {
    const answer = await askAI(question.trim().slice(0, 2000), typeof language === "string" ? language : "en");
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "AI request failed" });
  }
});

app.post("/api/trade-intel", rateLimit, async (req, res) => {
  const { originCountry, originRegion, originPort, destCountry, destRegion, destPort, category, product, language } = req.body || {};

  if (!originCountry || typeof originCountry !== "string" || !destCountry || typeof destCountry !== "string") {
    return res.status(400).json({ error: "originCountry and destCountry are required" });
  }

  try {
    const result = await getTradeIntelligence({
      originCountry: originCountry.trim().slice(0, 120),
      originRegion: typeof originRegion === "string" ? originRegion.trim().slice(0, 120) : "",
      originPort: typeof originPort === "string" ? originPort.trim().slice(0, 120) : "",
      destCountry: destCountry.trim().slice(0, 120),
      destRegion: typeof destRegion === "string" ? destRegion.trim().slice(0, 120) : "",
      destPort: typeof destPort === "string" ? destPort.trim().slice(0, 120) : "",
      category: typeof category === "string" ? category.trim().slice(0, 120) : "",
      product: typeof product === "string" ? product.trim().slice(0, 500) : "",
      language: typeof language === "string" ? language : "en",
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Trade intelligence request failed" });
  }
});

app.post("/api/india-imports", rateLimit, async (req, res) => {
  const { state, language } = req.body || {};

  if (!state || typeof state !== "string" || !state.trim()) {
    return res.status(400).json({ error: "state is required" });
  }

  try {
    const result = await getIndiaStateImports(state.trim().slice(0, 100), typeof language === "string" ? language : "en");
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "India imports request failed" });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

if (!process.env.VERCEL) {
  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  function shutdown(signal) {
    console.log(`Received ${signal}, shutting down...`);
    server.close(() => process.exit(0));
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

export default app;
