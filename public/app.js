const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia",
  "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium",
  "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei",
  "Bulgaria", "Cambodia", "Cameroon", "Canada", "Chile", "China", "Colombia", "Costa Rica",
  "Croatia", "Cuba", "Cyprus", "Czechia", "Denmark", "Dominican Republic", "Ecuador", "Egypt",
  "El Salvador", "Estonia", "Ethiopia", "Fiji", "Finland", "France", "Georgia", "Germany", "Ghana",
  "Greece", "Guatemala", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia",
  "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Libya", "Lithuania", "Luxembourg",
  "Madagascar", "Malaysia", "Maldives", "Mali", "Malta", "Mauritius", "Mexico", "Moldova",
  "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nepal",
  "Netherlands", "New Zealand", "Nicaragua", "Nigeria", "North Macedonia", "Norway", "Oman",
  "Pakistan", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
  "Qatar", "Romania", "Russia", "Rwanda", "Saudi Arabia", "Senegal", "Serbia", "Singapore",
  "Slovakia", "Slovenia", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden",
  "Switzerland", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Trinidad and Tobago", "Tunisia",
  "Turkey", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States",
  "Uruguay", "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

const PORT_STATES_BY_COUNTRY = {
  "India": {
    "Andhra Pradesh": ["Visakhapatnam", "Krishnapatnam", "Kakinada"],
    "Goa": ["Mormugao"],
    "Gujarat": ["Mundra", "Kandla", "Pipavav", "Hazira"],
    "Karnataka": ["New Mangalore"],
    "Kerala": ["Cochin (Vallarpadam)"],
    "Maharashtra": ["JNPT (Nhava Sheva)", "Mumbai Port"],
    "Odisha": ["Paradip", "Dhamra"],
    "Tamil Nadu": ["Chennai", "Ennore (Kamarajar)", "Tuticorin"],
    "West Bengal": ["Kolkata", "Haldia"]
  },
  "United States": {
    "California": ["Los Angeles", "Long Beach", "Oakland"],
    "Florida": ["Miami", "Jacksonville", "Port Everglades"],
    "Georgia": ["Savannah"],
    "Louisiana": ["New Orleans", "Baton Rouge"],
    "Maryland": ["Baltimore"],
    "New Jersey / New York": ["Port Newark", "New York / New Jersey"],
    "South Carolina": ["Charleston"],
    "Texas": ["Houston", "Corpus Christi"],
    "Virginia": ["Norfolk (Hampton Roads)"],
    "Washington": ["Seattle", "Tacoma"]
  },
  "Canada": {
    "British Columbia": ["Vancouver", "Prince Rupert"],
    "New Brunswick": ["Saint John"],
    "Nova Scotia": ["Halifax"],
    "Ontario": ["Toronto", "Hamilton", "Windsor"],
    "Quebec": ["Montreal", "Quebec City"]
  },
  "United Arab Emirates": {
    "Abu Dhabi": ["Khalifa Port"],
    "Dubai": ["Jebel Ali", "Port Rashid"],
    "Fujairah": ["Port of Fujairah"],
    "Sharjah": ["Port Khalid", "Khor Fakkan"]
  },
  "United Kingdom": {
    "England": ["Felixstowe", "Southampton", "London Gateway", "Liverpool"],
    "Northern Ireland": ["Belfast"],
    "Scotland": ["Grangemouth", "Aberdeen"],
    "Wales": ["Milford Haven", "Cardiff"]
  },
  "Australia": {
    "New South Wales": ["Port Botany (Sydney)", "Newcastle"],
    "Queensland": ["Brisbane", "Townsville"],
    "South Australia": ["Port Adelaide"],
    "Victoria": ["Melbourne", "Geelong"],
    "Western Australia": ["Fremantle", "Port Hedland"]
  },
  "Germany": {
    "Bremen": ["Bremerhaven"],
    "Hamburg": ["Port of Hamburg"],
    "Lower Saxony": ["Wilhelmshaven"]
  },
  "China": {
    "Guangdong": ["Shenzhen", "Guangzhou"],
    "Shandong": ["Qingdao"],
    "Shanghai": ["Port of Shanghai"],
    "Tianjin": ["Port of Tianjin"],
    "Zhejiang": ["Ningbo-Zhoushan"]
  },
  "Singapore": { "Central / West": ["Tuas Mega Port", "Jurong Port"] },
  "Japan": { "Kanagawa": ["Yokohama"], "Osaka": ["Port of Osaka"], "Tokyo": ["Port of Tokyo"] },
  "Netherlands": { "South Holland": ["Rotterdam"], "North Holland": ["Amsterdam"] }
};

const PRODUCTS_BY_CATEGORY = {
  "Agriculture & Spices": ["Organic Turmeric Powder", "Basmati Rice", "Cumin Seeds", "Black Pepper", "Cardamom", "Fresh Vegetables"],
  "Dry Fruits & Nuts": ["Almonds", "Cashew Nuts", "Walnuts", "Pistachios", "Raisins", "Dates", "Dried Figs (Anjeer)", "Fox Nuts (Makhana)"],
  "Food & Beverages": ["Green Tea", "Packaged Baby Food", "Roasted Coffee Beans", "Ready-to-Eat Meals", "Fruit Juices"],
  "Textiles & Apparel": ["Cotton T-Shirts", "Denim Jeans", "Home Linens & Towels", "Silk Fabrics"],
  "Electronics & Hardware": ["Smartphones & Accessories", "LED Lighting Fixtures", "Solar Panels & Inverters", "Printed Circuit Boards (PCBs)"],
  "Industrial Machinery": ["Industrial Centrifugal Pumps", "CNC Machine Parts", "Electric Motors", "Packaging Machinery"],
  "Pharmaceuticals & Chemicals": ["Generic Tablets & Capsules", "Active Pharmaceutical Ingredients (APIs)", "Citric Acid"],
  "Automotive Parts": ["Brake Pads & Rotors", "Alloy Wheels", "Engine Filters", "Rubber Tires"],
  "General Merchandise": ["Stainless Steel Kitchenware", "Wooden Furniture", "Handicrafts"]
};

// View switching
const views = document.querySelectorAll(".view");
const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mobileMenu = document.getElementById("mobileMenu");

function closeMobileMenu() {
  if (!mobileMenu || !menuToggleBtn) return;
  mobileMenu.classList.add("hidden");
  menuToggleBtn.setAttribute("aria-expanded", "false");
}

menuToggleBtn?.addEventListener("click", () => {
  const isHidden = mobileMenu.classList.toggle("hidden");
  menuToggleBtn.setAttribute("aria-expanded", String(!isHidden));
});

function switchView(viewName) {
  views.forEach((v) => v.classList.toggle("hidden", v.id !== `view-${viewName}`));
  navLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === viewName));
  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchView(el.dataset.view);
  });
});

// Populate Country Datalist
const countryListEl = document.getElementById("countryList");
for (const c of COUNTRIES) {
  const opt = document.createElement("option");
  opt.value = c;
  countryListEl.appendChild(opt);
}

// Trade Lookup Elements
const originCountryEl = document.getElementById("originCountry");
const originRegionEl = document.getElementById("originRegion");
const originStateListEl = document.getElementById("originStateList");
const originPortEl = document.getElementById("originPort");
const originPortListEl = document.getElementById("originPortList");
const destCountryEl = document.getElementById("destCountry");
const destRegionEl = document.getElementById("destRegion");
const destStateListEl = document.getElementById("destStateList");
const destPortEl = document.getElementById("destPort");
const destPortListEl = document.getElementById("destPortList");
const productCategoryEl = document.getElementById("productCategory");
const productNameEl = document.getElementById("productName");
const productNameListEl = document.getElementById("productNameList");
const productDescEl = document.getElementById("productDesc");
const swapBtn = document.getElementById("swapBtn");
const tradeForm = document.getElementById("tradeForm");
const searchSubmitBtn = document.getElementById("searchSubmitBtn");
const resultsPanel = document.getElementById("resultsPanel");
const resultsCorridorLabel = document.getElementById("resultsCorridorLabel");
const resultsTitle = document.getElementById("resultsTitle");
const resultsBody = document.getElementById("resultsBody");
const followUpChatBtn = document.getElementById("followUpChatBtn");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");

// Chat Elements
const clearChatBtn = document.getElementById("clearChatBtn");
const chatMessagesEl = document.getElementById("chatMessages");
const chatEmptyEl = document.getElementById("chatEmpty");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatSendBtn = document.getElementById("chatSendBtn");

let lastCorridorContext = "";
let chatHistory = [];
let isChatLoading = false;

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatInline(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return out;
}

function splitTableRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}

function isTableSeparator(line) {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function renderMarkdown(markdown) {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>`;
      const tbody = `<tbody>${rows.map((r) => `<tr>${headers.map((_, idx) => `<td>${formatInline(r[idx] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (line.trim() === "") { i++; continue; }

    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) { html.push(`<h${h[1].length}>${formatInline(h[2])}</h${h[1].length}>`); i++; continue; }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(`<li>${formatInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
        i++;
      }
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${formatInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
        i++;
      }
      html.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      para.push(lines[i]);
      i++;
    }
    html.push(`<p>${para.map((l) => formatInline(l)).join("<br />")}</p>`);
  }
  return html.join("\n");
}

function renderDocTable(title, docs) {
  if (!Array.isArray(docs) || docs.length === 0) return "";
  const rows = docs
    .map((d) => {
      const status = String(d.status || d.requirement || "Verify");
      let pillClass = "req-pill";
      if (/verify/i.test(status)) pillClass = "req-pill verify";
      else if (/cond/i.test(status)) pillClass = "req-pill conditional";
      const reason = d.reason || d.notes || "";
      return `<tr>
        <td><strong>${escapeHtml(d.document)}</strong></td>
        <td>${escapeHtml(d.authority)}</td>
        <td><span class="${pillClass}">${escapeHtml(status)}</span></td>
        <td>${escapeHtml(reason)}</td>
      </tr>`;
    })
    .join("");
  return `<div class="intel-block">
    <h3>${escapeHtml(title)}</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Document</th><th>Authority</th><th>Status</th><th>When Required / Reason</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}

function renderStructuredIntel(data, origin, dest) {
  const parts = [];
  if (data.summary) {
    parts.push(`<div class="summary-callout">${escapeHtml(data.summary)}</div>`);
  }

  parts.push(`<div class="intel-grid">
    ${renderDocTable(`Export Requirements (${origin})`, data.exportDocs)}
    ${renderDocTable(`Import Requirements (${dest})`, data.importDocs)}
  </div>`);

  if (Array.isArray(data.complianceNotes) && data.complianceNotes.length > 0) {
    const rows = data.complianceNotes
      .map(
        (n) => `<tr>
          <td><strong>${escapeHtml(n.area)}</strong></td>
          <td>${escapeHtml(n.guidance)}</td>
          <td><code>${escapeHtml(n.officialSource)}</code></td>
        </tr>`
      )
      .join("");
    parts.push(`<div class="intel-block">
      <h3>Compliance &amp; Regulatory Notes</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Area</th><th>Guidance</th><th>Official Source</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`);
  }

  if (data.hsGuidance || (Array.isArray(data.officialSources) && data.officialSources.length > 0)) {
    const sourcesHtml = Array.isArray(data.officialSources)
      ? `<div class="sources-list">${data.officialSources
          .map((s) => {
            if (s && typeof s === "object" && s.url && /^https?:\/\//i.test(s.url)) {
              return `<a class="source-tag source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.name || s.url)} &nearr;</a>`;
            }
            const label = typeof s === "string" ? s : s?.name || "";
            return `<span class="source-tag">${escapeHtml(label)}</span>`;
          })
          .join("")}</div>`
      : "";
    parts.push(`<div class="hs-box">
      <strong>HS / Commodity Classification &amp; Verification:</strong> ${escapeHtml(data.hsGuidance || "Verify exact tariff classification with official customs portals.")}
      ${sourcesHtml}
    </div>`);
  }

  return parts.join("");
}

async function runTradeSearch() {
  const originCountry = originCountryEl.value.trim();
  const originRegion = originRegionEl.value.trim();
  const originPort = originPortEl.value.trim();
  const destCountry = destCountryEl.value.trim();
  const destRegion = destRegionEl.value.trim();
  const destPort = destPortEl.value.trim();
  const category = productCategoryEl.value;
  const productName = productNameEl.value.trim();
  const productDesc = productDescEl.value.trim();
  const product = [productName, productDesc].filter(Boolean).join(" — ");

  if (!originCountry || !destCountry) return;

  const originLabel = [originPort, originRegion, originCountry].filter(Boolean).join(", ");
  const destLabel = [destPort, destRegion, destCountry].filter(Boolean).join(", ");
  lastCorridorContext = `Corridor: ${originLabel} -> ${destLabel} | Category: ${category} | Product: ${product || "General commercial goods"}`;

  resultsPanel.classList.remove("hidden");
  resultsCorridorLabel.textContent = `${originLabel.toUpperCase()} → ${destLabel.toUpperCase()}`;
  resultsTitle.textContent = product ? `${category}: ${product}` : `${originCountry} to ${destCountry}`;
  resultsBody.innerHTML = `<div class="loading-box"><span class="spinner"></span><span>Loading ${escapeHtml(originCountry)} &rarr; ${escapeHtml(destCountry)} requirements...</span></div>`;
  searchSubmitBtn.disabled = true;

  try {
    const res = await fetch("/api/trade-intel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ originCountry, originRegion, originPort, destCountry, destRegion, destPort, category, product }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    resultsBody.innerHTML = data.structured
      ? renderStructuredIntel(data.structured, originCountry, destCountry)
      : `<div class="markdown">${renderMarkdown(data.markdown || "")}</div>`;
  } catch (err) {
    resultsBody.innerHTML = `<div class="error-box">Error: ${escapeHtml(err.message)}</div>`;
  } finally {
    searchSubmitBtn.disabled = false;
  }
}

function updatePortListForState(countryName, stateName, portListEl, portInputEl, clearIfMismatch = true) {
  const stateMap = PORT_STATES_BY_COUNTRY[countryName.trim()] || {};
  const ports = stateMap[stateName.trim()] || [];
  portListEl.innerHTML = "";
  for (const p of ports) {
    const opt = document.createElement("option");
    opt.value = p;
    portListEl.appendChild(opt);
  }
  if (ports.length > 0) {
    portInputEl.placeholder = `Choose 1 port (${ports.length} in state)`;
    if (clearIfMismatch && !ports.some((p) => p.toLowerCase() === portInputEl.value.trim().toLowerCase())) {
      portInputEl.value = ports[0];
    }
  } else {
    portInputEl.placeholder = "Type port name (optional)";
  }
}

function updatePortStateOptions(countryName, stateListEl, stateInputEl, portListEl, portInputEl, clearIfMismatch = true) {
  const stateMap = PORT_STATES_BY_COUNTRY[countryName.trim()] || {};
  const states = Object.keys(stateMap);
  stateListEl.innerHTML = "";
  for (const s of states) {
    const opt = document.createElement("option");
    opt.value = s;
    stateListEl.appendChild(opt);
  }
  if (states.length > 0) {
    stateInputEl.placeholder = `Select port state (${states.length} available)`;
    if (clearIfMismatch && !states.some((s) => s.toLowerCase() === stateInputEl.value.trim().toLowerCase())) {
      stateInputEl.value = states[0];
    }
  } else {
    stateInputEl.placeholder = "Type port state / region (optional)";
  }
  updatePortListForState(countryName, stateInputEl.value, portListEl, portInputEl, clearIfMismatch);
}

function updateProductOptions(category, keepExisting = false) {
  const items = PRODUCTS_BY_CATEGORY[category] || [];
  productNameListEl.innerHTML = "";
  for (const item of items) {
    const opt = document.createElement("option");
    opt.value = item;
    productNameListEl.appendChild(opt);
  }
  if (!keepExisting && items.length > 0) {
    productNameEl.value = items[0];
  }
}

swapBtn.addEventListener("click", () => {
  const oc = originCountryEl.value;
  const or = originRegionEl.value;
  const op = originPortEl.value;
  originCountryEl.value = destCountryEl.value;
  originRegionEl.value = destRegionEl.value;
  originPortEl.value = destPortEl.value;
  destCountryEl.value = oc;
  destRegionEl.value = or;
  destPortEl.value = op;
  updatePortStateOptions(originCountryEl.value, originStateListEl, originRegionEl, originPortListEl, originPortEl, false);
  updatePortStateOptions(destCountryEl.value, destStateListEl, destRegionEl, destPortListEl, destPortEl, false);
});

productCategoryEl.addEventListener("change", () => updateProductOptions(productCategoryEl.value, false));
originCountryEl.addEventListener("input", () => updatePortStateOptions(originCountryEl.value, originStateListEl, originRegionEl, originPortListEl, originPortEl));
originRegionEl.addEventListener("input", () => updatePortListForState(originCountryEl.value, originRegionEl.value, originPortListEl, originPortEl));
destCountryEl.addEventListener("input", () => updatePortStateOptions(destCountryEl.value, destStateListEl, destRegionEl, destPortListEl, destPortEl));
destRegionEl.addEventListener("input", () => updatePortListForState(destCountryEl.value, destRegionEl.value, destPortListEl, destPortEl));

tradeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runTradeSearch();
});

document.querySelectorAll(".try-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    originCountryEl.value = btn.dataset.origin || "";
    originRegionEl.value = btn.dataset.oreg || "";
    destCountryEl.value = btn.dataset.dest || "";
    destRegionEl.value = btn.dataset.dreg || "";
    if (btn.dataset.cat) productCategoryEl.value = btn.dataset.cat;
    updateProductOptions(productCategoryEl.value, true);
    if (btn.dataset.prod) {
      productNameEl.value = btn.dataset.prod;
      productDescEl.value = "";
    }
    updatePortStateOptions(originCountryEl.value, originStateListEl, originRegionEl, originPortListEl, originPortEl, true);
    updatePortStateOptions(destCountryEl.value, destStateListEl, destRegionEl, destPortListEl, destPortEl, true);
    runTradeSearch();
  });
});

followUpChatBtn.addEventListener("click", () => {
  if (lastCorridorContext) {
    chatInput.value = `Follow up on ${lastCorridorContext}. What are the key customs & Incoterms considerations?`;
    chatSendBtn.disabled = false;
  }
  switchView("bot");
  chatInput.focus();
});

// India State-Wise Imports (fetched live from AI model)
const INDIA_STATES = [
  "Maharashtra", "Gujarat", "Tamil Nadu", "Karnataka", "Delhi / NCR",
  "Andhra Pradesh", "West Bengal", "Kerala", "Uttar Pradesh", "Telangana",
  "Haryana", "Rajasthan", "Punjab", "Odisha", "Madhya Pradesh",
  "Goa", "Bihar", "Jharkhand", "Chhattisgarh", "Assam",
  "Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir", "Puducherry", "Chandigarh"
];

const indiaStateListEl = document.getElementById("indiaStateList");
const stateSearchInput = document.getElementById("stateSearchInput");
const stateImportDetailEl = document.getElementById("stateImportDetail");
let activeIndiaState = INDIA_STATES[0];
const stateImportsCache = new Map();

function renderIndiaStateList(filter = "") {
  const q = filter.trim().toLowerCase();
  indiaStateListEl.innerHTML = "";
  const matches = INDIA_STATES.filter((s) => !q || s.toLowerCase().includes(q));

  for (const stateName of matches) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `state-btn${stateName === activeIndiaState ? " active" : ""}`;
    btn.innerHTML = `<span>${escapeHtml(stateName)}</span><small>${stateImportsCache.has(stateName) ? "Loaded" : "AI"}</small>`;
    btn.addEventListener("click", () => {
      activeIndiaState = stateName;
      renderIndiaStateList(stateSearchInput.value);
      loadIndiaStateImports(stateName);
    });
    indiaStateListEl.appendChild(btn);
  }
}

function renderIndiaStateDetail(stateName, data) {
  if (data.markdown) {
    stateImportDetailEl.innerHTML = `
      <div class="state-head">
        <div>
          <div class="eyebrow-blue">LIVE AI STATE IMPORT PROFILE</div>
          <h2>${escapeHtml(stateName)} — Top Imported Items</h2>
        </div>
        <button class="btn btn-outline btn-sm" id="refreshStateBtn" type="button">Refresh from AI</button>
      </div>
      <div class="markdown">${renderMarkdown(data.markdown)}</div>
    `;
  } else {
    const s = data.structured;
    const rows = (s.items || [])
      .map(
        (i) => `<tr>
          <td><strong>${escapeHtml(i.item)}</strong></td>
          <td><code>HS ${escapeHtml(i.hs)}</code></td>
          <td>${escapeHtml(i.category)}</td>
          <td>${escapeHtml(i.sources)}</td>
          <td>${escapeHtml(i.reason)}</td>
          <td><button class="btn btn-soft-blue btn-xs ask-state-item" type="button" data-state="${escapeHtml(stateName)}" data-item="${escapeHtml(i.item)}">Ask AI</button></td>
        </tr>`
      )
      .join("");

    stateImportDetailEl.innerHTML = `
      <div class="state-head">
        <div>
          <div class="eyebrow-blue">LIVE AI STATE IMPORT PROFILE</div>
          <h2>${escapeHtml(s.state || stateName)} — Top Imported Items</h2>
          ${s.ports ? `<p class="state-ports-line"><strong>Major Ports / ICDs:</strong> ${escapeHtml(s.ports)}</p>` : ""}
        </div>
        <button class="btn btn-outline btn-sm" id="refreshStateBtn" type="button">Refresh from AI</button>
      </div>
      ${s.summary ? `<div class="summary-callout">${escapeHtml(s.summary)}</div>` : ""}
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Commodity</th><th>HS Ch.</th><th>Category</th><th>Top Sources</th><th>Key Driver</th><th>AI</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  document.getElementById("refreshStateBtn")?.addEventListener("click", () => loadIndiaStateImports(stateName, true));
  stateImportDetailEl.querySelectorAll(".ask-state-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      chatInput.value = `What are the key import documents, customs steps, and official portals for importing ${btn.dataset.item} into ${btn.dataset.state}, India?`;
      chatSendBtn.disabled = false;
      switchView("bot");
      chatForm.requestSubmit();
    });
  });
}

async function loadIndiaStateImports(stateName, forceRefresh = false) {
  if (!forceRefresh && stateImportsCache.has(stateName)) {
    renderIndiaStateDetail(stateName, stateImportsCache.get(stateName));
    return;
  }

  stateImportDetailEl.innerHTML = `
    <div class="state-head">
      <div>
        <div class="eyebrow-blue">LIVE AI STATE IMPORT PROFILE</div>
        <h2>${escapeHtml(stateName)} — Top Imported Items</h2>
      </div>
    </div>
    <div class="loading-box"><span class="spinner"></span><span>Fetching ${escapeHtml(stateName)} import items from AI model...</span></div>
  `;

  try {
    const res = await fetch("/api/india-imports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state: stateName }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    stateImportsCache.set(stateName, data);
    renderIndiaStateList(stateSearchInput.value);
    renderIndiaStateDetail(stateName, data);
  } catch (err) {
    stateImportDetailEl.innerHTML = `
      <div class="state-head">
        <div>
          <div class="eyebrow-blue">LIVE AI STATE IMPORT PROFILE</div>
          <h2>${escapeHtml(stateName)} — Top Imported Items</h2>
        </div>
        <button class="btn btn-outline btn-sm" id="retryStateBtn" type="button">Retry</button>
      </div>
      <div class="error-box">Error: ${escapeHtml(err.message)}</div>
    `;
    document.getElementById("retryStateBtn")?.addEventListener("click", () => loadIndiaStateImports(stateName, true));
  }
}

stateSearchInput.addEventListener("input", () => renderIndiaStateList(stateSearchInput.value));

// Trade Bot Chat
function renderChat() {
  chatMessagesEl.innerHTML = "";
  if (chatHistory.length === 0) {
    chatMessagesEl.appendChild(chatEmptyEl);
    return;
  }
  for (const msg of chatHistory) {
    const row = document.createElement("div");
    row.className = `chat-msg ${msg.role}`;
    const bubble = document.createElement("div");
    bubble.className = msg.role === "user" ? "chat-bubble" : "chat-bubble markdown";
    if (msg.role === "user") {
      bubble.textContent = msg.content;
    } else if (msg.isError) {
      bubble.innerHTML = `<div class="error-box">${escapeHtml(msg.content)}</div>`;
    } else {
      bubble.innerHTML = renderMarkdown(msg.content);
    }
    row.appendChild(bubble);
    chatMessagesEl.appendChild(row);
  }
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

async function sendChatMessage(text) {
  const q = text.trim();
  if (!q || isChatLoading) return;
  chatHistory.push({ role: "user", content: q });
  chatInput.value = "";
  chatSendBtn.disabled = true;
  isChatLoading = true;
  renderChat();

  const loadingRow = document.createElement("div");
  loadingRow.className = "chat-msg assistant";
  loadingRow.innerHTML = `<div class="chat-bubble"><div class="loading-box" style="padding:4px 0;"><span class="spinner"></span><span>Thinking...</span></div></div>`;
  chatMessagesEl.appendChild(loadingRow);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    chatHistory.push({ role: "assistant", content: data.answer });
  } catch (err) {
    chatHistory.push({ role: "assistant", content: err.message, isError: true });
  } finally {
    isChatLoading = false;
    chatSendBtn.disabled = chatInput.value.trim().length === 0;
    renderChat();
  }
}

document.querySelectorAll(".suggested-btn").forEach((btn) => {
  btn.addEventListener("click", () => sendChatMessage(btn.dataset.q || ""));
});

clearChatBtn.addEventListener("click", () => {
  chatHistory = [];
  renderChat();
});

chatInput.addEventListener("input", () => {
  chatSendBtn.disabled = isChatLoading || chatInput.value.trim().length === 0;
});

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    chatForm.requestSubmit();
  }
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendChatMessage(chatInput.value);
});

// Request a Quote
const quoteForm = document.getElementById("quoteForm");
const quoteResult = document.getElementById("quoteResult");
quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const origin = document.getElementById("quoteOrigin").value.trim();
  const dest = document.getElementById("quoteDest").value.trim();
  const container = document.getElementById("quoteContainer").value;
  const count = document.getElementById("quoteCount").value;
  const cargo = document.getElementById("quoteCargo").value.trim();
  const company = document.getElementById("quoteCompany").value.trim();
  quoteResult.classList.remove("hidden");
  quoteResult.textContent = `Quote summary prepared for ${company}: ${count} × ${container} (${cargo}) from ${origin} to ${dest}.`;
});

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    const data = await res.json();
    if (res.ok && data.status === "ok") {
      statusDot.className = "status-dot online";
      statusText.textContent = `${data.provider} ready`;
    } else {
      throw new Error("offline");
    }
  } catch {
    statusDot.className = "status-dot offline";
    statusText.textContent = "API offline";
  }
}

checkHealth();
updatePortStateOptions(originCountryEl.value, originStateListEl, originRegionEl, originPortListEl, originPortEl, false);
updatePortStateOptions(destCountryEl.value, destStateListEl, destRegionEl, destPortListEl, destPortEl, false);
updateProductOptions(productCategoryEl.value, true);
renderIndiaStateList();
stateImportDetailEl.innerHTML = `
  <div class="state-head">
    <div>
      <div class="eyebrow-blue">LIVE AI STATE IMPORT PROFILE</div>
      <h2>Select a state to fetch top imported items</h2>
      <p class="state-ports-line">Click any Indian state on the left to load live import data from the AI model.</p>
    </div>
    <button class="btn btn-navy btn-sm" id="loadFirstStateBtn" type="button">Load Maharashtra &rarr;</button>
  </div>
`;
document.getElementById("loadFirstStateBtn")?.addEventListener("click", () => loadIndiaStateImports(activeIndiaState));

document.querySelectorAll('[data-view="india-imports"]').forEach((el) => {
  el.addEventListener("click", () => {
    if (!stateImportsCache.has(activeIndiaState)) {
      loadIndiaStateImports(activeIndiaState);
    }
  });
});
