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

// View switching & Back navigation
const views = document.querySelectorAll(".view");
const navLinks = document.querySelectorAll(".nav-link");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIconOpen = document.getElementById("menuIconOpen");
const menuIconClose = document.getElementById("menuIconClose");
let currentView = "home";
const viewHistory = [];

function setMobileMenuOpen(isOpen) {
  if (!mobileMenu || !menuToggleBtn) return;
  mobileMenu.classList.toggle("hidden", !isOpen);
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  menuIconOpen?.classList.toggle("hidden", isOpen);
  menuIconClose?.classList.toggle("hidden", !isOpen);
}

menuToggleBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isCurrentlyOpen = menuToggleBtn.getAttribute("aria-expanded") === "true";
  setMobileMenuOpen(!isCurrentlyOpen);
});

document.addEventListener("click", (e) => {
  if (!mobileMenu || mobileMenu.classList.contains("hidden")) return;
  if (!e.target.closest(".navbar")) {
    setMobileMenuOpen(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMobileMenuOpen(false);
});

function switchView(viewName, pushHistory = true) {
  if (pushHistory && currentView && currentView !== viewName) {
    viewHistory.push(currentView);
  }
  currentView = viewName;
  views.forEach((v) => v.classList.toggle("hidden", v.id !== `view-${viewName}`));
  navLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === viewName));
  mobileNavLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === viewName));
  setMobileMenuOpen(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-back]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const prev = viewHistory.pop() || "home";
    switchView(prev, false);
  });
});

// Theme toggle (Light / Dark)
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIconMoon = document.getElementById("themeIconMoon");
const themeIconSun = document.getElementById("themeIconSun");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("trade_bot_theme", theme);
  themeIconMoon?.classList.toggle("hidden", theme === "dark");
  themeIconSun?.classList.toggle("hidden", theme !== "dark");
}
applyTheme(localStorage.getItem("trade_bot_theme") || "light");
themeToggleBtn?.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// Language switcher (EN / HI / GU)
const I18N = {
  en: {
    navHome: "Home", navLookup: "Trade Lookup", navImports: "India Imports", navBot: "Trade Bot",
    navQuote: "Request a quote ↗", navQuoteShort: "Request a quote",
    backBtn: "← Back to Home", internalPill: "Internal page",
    heroEyebrow: "OCEAN FREIGHT / GLOBAL TRADE", heroTitle: "Plan your shipment. Track it to port.",
    heroSub: "Check import and export requirements, explore India's state-wise top imports, and ask Trade Bot before your cargo leaves port.",
    heroBtnLookup: "Check trade requirements ↗", heroBtnImports: "India state-wise imports →",
    qcLookupTitle: "Trade lookup", qcLookupSub: "Check documents for your route",
    qcImportsTitle: "India state imports", qcImportsSub: "Top imported items by state & portals",
    qcBotTitle: "Ask Trade Bot", qcBotSub: "AI assistant for customs & Incoterms",
    toolsEyebrow: "SHIPPING TOOLS", toolsTitle: "Tools for every stage of shipping",
    tool1Title: "Trade requirements", tool1Sub: "Find Required, Conditional, and Verify documents for any country and port pair.", tool1Link: "Open trade lookup →",
    tool2Title: "India state imports", tool2Sub: "Explore the top imported commodities across Indian states plus official trade portals.", tool2Link: "View state imports →",
    tool3Title: "Trade assistant", tool3Sub: "Ask about Incoterms, paperwork, CFIA/DGFT rules, or what to check before shipping.", tool3Link: "Ask Trade Bot →",
    tool4Title: "Freight quote", tool4Sub: "Share your origin port, destination port, and container details for a shipment quote.", tool4Link: "Request a quote →",
    howEyebrow: "HOW IT WORKS", howTitle: "From route planning to arrival",
    step1Title: "Plan your route", step1Sub: "Choose the exporting and importing countries, port states, and specific ports.",
    step2Title: "Verify requirements", step2Sub: "See what is Required, Conditional, or needs verification against official portals.",
    step3Title: "Ask & ship", step3Sub: "Use Trade Bot for follow-ups or submit a freight quote request for your cargo.",
    ctaTitle: "Ready to ship?", ctaSub: "Tell us what you're moving, where it's going, and when it needs to leave.",
    lookupEyebrow: "TRADE INTELLIGENCE", lookupTitle: "Import & export requirements",
    lookupSub: "Enter an origin, a destination, and a product to find the documents and compliance steps to check.",
    routeCardTitle: "Route & product", routeCardSub: "Select both ports and describe the goods you're planning to ship.",
    badgeOrigin: "ORIGIN", badgeDest: "DESTINATION", exportFrom: "Export from", importTo: "Import to",
    lblOriginCountry: "Exporting country", lblOriginRegion: "Port state / region", lblOriginPort: "Export port",
    lblDestCountry: "Importing country", lblDestRegion: "Port state / region", lblDestPort: "Import port",
    lblCategory: "Category", lblProductName: "Export product name", lblProductDesc: "Packaging / details (optional)",
    catPlaceholder: "Select category...", catAgri: "Agriculture & Spices", catDryFruits: "Dry Fruits & Nuts",
    catFood: "Food & Beverages", catTextiles: "Textiles & Apparel", catElectronics: "Electronics & Hardware",
    catMachinery: "Industrial Machinery", catPharma: "Pharmaceuticals & Chemicals", catAuto: "Automotive Parts", catGeneral: "General Merchandise",
    phCountry: "Type or select any country", phState: "Select or type state with ports", phPort: "Choose 1 port",
    phProductName: "Select or type product name", phProductDesc: "e.g. Packed in 1 kg bags for commercial sale",
    tryLabel: "Try:", btnFindTrade: "Find trade requirements →", btnAskFollowUp: "Ask Trade Bot →",
    importsEyebrow: "INDIA TRADE RESEARCH", importsTitle: "Most imported items in India (State-wise)",
    importsSub: "Select any Indian state to inspect its top imported commodities, major ports, and source countries — plus official government portals.",
    statesSidebarTitle: "Indian States & UTs", phStateFilter: "Filter state or item...",
    portalsEyebrow: "OFFICIAL GOVERNMENT PORTALS", portalsTitle: "5 Official Websites for Indian Trade Research",
    portalsSub: "Verify live commodity numbers, HS codes, export/import policies, and state-wise product data directly on government portals.",
    portal1Desc: "State-wise & commodity-wise Indian trade overview", portal2Desc: "IEC code, import/export policy & licensing",
    portal3Desc: "One District One Product state-wise directory", portal4Desc: "HS-wise tariffs, RoO & top partner markets", portal5Desc: "Official HS-chapter import & export statistics",
    botEyebrow: "TRADE ASSISTANT", botTitle: "Ask Trade Bot", botSub: "Get guidance on shipping documents, customs requirements, and Incoterms.",
    suggestedTitle: "Suggested questions", sq1: "Compare FOB and CIF", sq2: "What documents do I need to export spices from India?",
    sq3: "Top imported items into Gujarat ports", sq4: "How do I choose a container?",
    botCardTitle: "Trade Bot assistant", botCardSub: "Shipping documents • Customs • Incoterms", btnNewChat: "+ New chat",
    chatWelcome: "What are you shipping? Share your origin, destination, and cargo, or pick a suggested question to get started.",
    phChatInput: "Ask any trade question...", btnSend: "Send ↑", chatNote: "Always verify trade guidance with the relevant customs authority.",
    quoteEyebrow: "FREIGHT QUOTE", quoteTitle: "Request a shipping quote", quoteSub: "Share your route, cargo details, and timing so the freight team can prepare a quote.",
    quoteCardTitle: "Shipment details", lblQuoteOrigin: "Origin port", lblQuoteDest: "Destination port",
    lblQuoteContainer: "Container type", lblQuoteCount: "Number of containers", lblQuoteCargo: "Cargo description",
    lblQuoteDate: "Cargo ready date", lblQuoteCompany: "Company name", lblQuoteEmail: "Work email",
    phQuoteOrigin: "e.g. Mundra, India", phQuoteDest: "e.g. Toronto, Canada", phQuoteCount: "e.g. 1",
    phQuoteCargo: "e.g., palleted packaged food", phQuoteCompany: "Enter company name", phQuoteEmail: "name@company.com",
    quoteDisclaimer: "This request is not a booking.", btnQuoteSubmit: "Submit quote request →",
    beforeReqTitle: "Before you request", tipRouteTitle: "Route", tipRouteSub: "Have your origin and destination ports ready.",
    tipCargoTitle: "Cargo", tipCargoSub: "Know your total weight, dimensions, and any temperature needs.",
    tipTimingTitle: "Timing", tipTimingSub: "Include the earliest date your cargo can be collected.",
    footerDisclaimer: "Trade guidance only. Confirm requirements with official sources or a licensed customs broker."
  },
  hi: {
    navHome: "होम", navLookup: "ट्रेड लुकअप", navImports: "भारत आयात", navBot: "ट्रेड बॉट",
    navQuote: "कोटेशन लें ↗", navQuoteShort: "कोटेशन लें",
    backBtn: "← होम पर वापस", internalPill: "आंतरिक पृष्ठ",
    heroEyebrow: "समुद्री माल ढुलाई / वैश्विक व्यापार", heroTitle: "अपना शिपमेंट प्लान करें। पोर्ट तक ट्रैक करें।",
    heroSub: "आयात-निर्यात दस्तावेज़ देखें, भारत के राज्यवार प्रमुख आयात जानें और पोर्ट से माल भेजने से पहले ट्रेड बॉट से पूछें।",
    heroBtnLookup: "ट्रेड आवश्यकताएँ देखें ↗", heroBtnImports: "भारत राज्यवार आयात →",
    qcLookupTitle: "ट्रेड लुकअप", qcLookupSub: "अपने रूट के दस्तावेज़ जांचें",
    qcImportsTitle: "भारत राज्य आयात", qcImportsSub: "राज्यवार प्रमुख आयात और पोर्टल",
    qcBotTitle: "ट्रेड बॉट से पूछें", qcBotSub: "कस्टम्स और इनकोटरम्स AI सहायक",
    toolsEyebrow: "शिपिंग टूल्स", toolsTitle: "शिपिंग के हर चरण के लिए टूल",
    tool1Title: "ट्रेड आवश्यकताएँ", tool1Sub: "किसी भी देश और पोर्ट जोड़ी के लिए Required, Conditional और Verify दस्तावेज़ खोजें।", tool1Link: "ट्रेड लुकअप खोलें →",
    tool2Title: "भारत राज्य आयात", tool2Sub: "भारतीय राज्यों में प्रमुख आयातित वस्तुएँ और आधिकारिक व्यापार पोर्टल देखें।", tool2Link: "राज्य आयात देखें →",
    tool3Title: "ट्रेड असिस्टेंट", tool3Sub: "इनकोटरम्स, कागजात और CFIA/DGFT नियमों के बारे में पूछें।", tool3Link: "ट्रेड बॉट से पूछें →",
    tool4Title: "फ्रेट कोटेशन", tool4Sub: "शिपमेंट कोट के लिए मूल पोर्ट, गंतव्य पोर्ट और कंटेनर विवरण साझा करें।", tool4Link: "कोटेशन मांगें →",
    howEyebrow: "यह कैसे काम करता है", howTitle: "रूट प्लानिंग से आगमन तक",
    step1Title: "रूट चुनें", step1Sub: "निर्यात और आयात देश, पोर्ट राज्य और विशिष्ट पोर्ट चुनें।",
    step2Title: "नियम जांचें", step2Sub: "आधिकारिक पोर्टल के अनुसार Required, Conditional या Verify दस्तावेज़ देखें।",
    step3Title: "पूछें और भेजें", step3Sub: "अतिरिक्त सवालों के लिए ट्रेड बॉट उपयोग करें या फ्रेट कोट मांगें।",
    ctaTitle: "शिपिंग के लिए तैयार?", ctaSub: "बताएं कि आप क्या भेज रहे हैं, कहाँ भेज रहे हैं और कब भेजना है।",
    lookupEyebrow: "ट्रेड इंटेलिजेंस", lookupTitle: "आयात और निर्यात आवश्यकताएँ",
    lookupSub: "दस्तावेज़ और नियम जानने के लिए मूल देश, गंतव्य देश और उत्पाद दर्ज करें।",
    routeCardTitle: "रूट और उत्पाद", routeCardSub: "दोनों पोर्ट चुनें और अपने माल का विवरण लिखें।",
    badgeOrigin: "मूल स्थान", badgeDest: "गंतव्य", exportFrom: "निर्यात कहाँ से", importTo: "आयात कहाँ को",
    lblOriginCountry: "निर्यात देश", lblOriginRegion: "पोर्ट राज्य / क्षेत्र", lblOriginPort: "निर्यात पोर्ट",
    lblDestCountry: "आयात देश", lblDestRegion: "पोर्ट राज्य / क्षेत्र", lblDestPort: "आयात पोर्ट",
    lblCategory: "श्रेणी", lblProductName: "निर्यात उत्पाद का नाम", lblProductDesc: "पैकेजिंग / विवरण (वैकल्पिक)",
    catPlaceholder: "श्रेणी चुनें...", catAgri: "कृषि और मसाले", catDryFruits: "सूखे मेवे और नट्स",
    catFood: "खाद्य और पेय", catTextiles: "वस्त्र और परिधान", catElectronics: "इलेक्ट्रॉनिक्स और हार्डवेयर",
    catMachinery: "औद्योगिक मशीनरी", catPharma: "फार्मा और रसायन", catAuto: "ऑटोमोबाइल पार्ट्स", catGeneral: "सामान्य व्यापारिक वस्तुएँ",
    phCountry: "देश का नाम टाइप करें या चुनें", phState: "पोर्ट वाला राज्य टाइप करें या चुनें", phPort: "1 पोर्ट चुनें या लिखें",
    phProductName: "उत्पाद का नाम लिखें या चुनें", phProductDesc: "जैसे 1 किग्रा बैग में पैक",
    tryLabel: "उदाहरण:", btnFindTrade: "ट्रेड आवश्यकताएँ खोजें →", btnAskFollowUp: "ट्रेड बॉट से पूछें →",
    importsEyebrow: "भारत व्यापार शोध", importsTitle: "भारत में सर्वाधिक आयातित वस्तुएँ (राज्यवार)",
    importsSub: "प्रमुख आयातित वस्तुएँ, पोर्ट और स्रोत देश देखने के लिए कोई भी भारतीय राज्य चुनें।",
    statesSidebarTitle: "भारतीय राज्य और केंद्र शासित प्रदेश", phStateFilter: "राज्य या वस्तु खोजें...",
    portalsEyebrow: "आधिकारिक सरकारी पोर्टल", portalsTitle: "भारतीय व्यापार शोध के 5 आधिकारिक पोर्टल",
    portalsSub: "सरकारी पोर्टलों पर लाइव कमोडिटी डेटा, HS कोड और नीतियां जांचें।",
    portal1Desc: "राज्यवार और वस्तुवार भारतीय व्यापार विवरण", portal2Desc: "IEC कोड, आयात/निर्यात नीति और लाइसेंस",
    portal3Desc: "वन डिस्ट्रिक्ट वन प्रोडक्ट राज्यवार निर्देशिका", portal4Desc: "HS टैरिफ, RoO और प्रमुख बाजार", portal5Desc: "आधिकारिक HS-चैप्टर आयात-निर्यात आंकड़े",
    botEyebrow: "ट्रेड असिस्टेंट", botTitle: "ट्रेड बॉट से पूछें", botSub: "शिपिंग दस्तावेज़, कस्टम नियम और इनकोटरम्स पर मार्गदर्शन पाएं।",
    suggestedTitle: "सुझाए गए प्रश्न", sq1: "FOB और CIF की तुलना करें", sq2: "भारत से मसाले निर्यात करने के लिए कौन से दस्तावेज़ चाहिए?",
    sq3: "गुजरात पोर्ट्स में प्रमुख आयातित वस्तुएँ", sq4: "कंटेनर कैसे चुनें?",
    botCardTitle: "ट्रेड बॉट सहायक", botCardSub: "शिपिंग दस्तावेज़ • कस्टम्स • इनकोटरम्स", btnNewChat: "+ नई चैट",
    chatWelcome: "आप क्या शिप कर रहे हैं? अपना मूल देश, गंतव्य और माल बताएं, या सुझाया गया प्रश्न चुनें।",
    phChatInput: "कोई भी व्यापार प्रश्न पूछें...", btnSend: "भेजें ↑", chatNote: "हमेशा संबंधित कस्टम प्राधिकरण से पुष्टि करें।",
    quoteEyebrow: "फ्रेट कोट", quoteTitle: "शिपिंग कोटेशन अनुरोध", quoteSub: "अपना रूट, कार्गो विवरण और समय साझा करें।",
    quoteCardTitle: "शिपमेंट विवरण", lblQuoteOrigin: "मूल पोर्ट", lblQuoteDest: "गंतव्य पोर्ट",
    lblQuoteContainer: "कंटेनर प्रकार", lblQuoteCount: "कंटेनर संख्या", lblQuoteCargo: "कार्गो विवरण",
    lblQuoteDate: "कार्गो तैयार तिथि", lblQuoteCompany: "कंपनी का नाम", lblQuoteEmail: "कार्य ईमेल",
    phQuoteOrigin: "जैसे मुंद्रा, भारत", phQuoteDest: "जैसे टोरंटो, कनाडा", phQuoteCount: "जैसे 1",
    phQuoteCargo: "जैसे पैलेट पैक्ड फूड", phQuoteCompany: "कंपनी का नाम लिखें", phQuoteEmail: "name@company.com",
    quoteDisclaimer: "यह अनुरोध बुकिंग नहीं है।", btnQuoteSubmit: "कोटेशन अनुरोध भेजें →",
    beforeReqTitle: "अनुरोध से पहले", tipRouteTitle: "रूट", tipRouteSub: "अपने मूल और गंतव्य पोर्ट तैयार रखें।",
    tipCargoTitle: "कार्गो", tipCargoSub: "कुल वजन, आयाम और तापमान आवश्यकता जानें।",
    tipTimingTitle: "समय", tipTimingSub: "माल उठाने की सबसे पहली तारीख लिखें।",
    footerDisclaimer: "केवल सामान्य मार्गदर्शन। आधिकारिक स्रोतों या लाइसेंस प्राप्त कस्टम ब्रोकर से पुष्टि करें।"
  },
  gu: {
    navHome: "હોમ", navLookup: "ટ્રેડ લુકઅપ", navImports: "ભારત આયાત", navBot: "ટ્રેડ બોટ",
    navQuote: "ક્વોટ મેળવો ↗", navQuoteShort: "ક્વોટ મેળવો",
    backBtn: "← હોમ પર પાછા", internalPill: "આંતરિક પૃષ્ઠ",
    heroEyebrow: "સમુદ્રી કાર્ગો / વૈશ્વિક વેપાર", heroTitle: "તમારું શિપમેન્ટ પ્લાન કરો. પોર્ટ સુધી ટ્રેક કરો.",
    heroSub: "આયાત-નિકાસ દસ્તાવેજો તપાસો, ભારતની રાજ્યવાર મુખ્ય આયાત જુઓ અને માલ મોકલતા પહેલા ટ્રેડ બોટને પૂછો.",
    heroBtnLookup: "ટ્રેડ જરૂરિયાતો તપાસો ↗", heroBtnImports: "ભારત રાજ્યવાર આયાત →",
    qcLookupTitle: "ટ્રેડ લુકઅપ", qcLookupSub: "તમારા રૂટ માટે દસ્તાવેજો તપાસો",
    qcImportsTitle: "ભારત રાજ્ય આયાત", qcImportsSub: "રાજ્યવાર મુખ્ય આયાત અને પોર્ટલ્સ",
    qcBotTitle: "ટ્રેડ બોટને પૂછો", qcBotSub: "કસ્ટમ્સ અને ઇન્કોટર્મ્સ AI સહાયક",
    toolsEyebrow: "શિપિંગ ટૂલ્સ", toolsTitle: "શિપિંગના દરેક તબક્કા માટે ટૂલ્સ",
    tool1Title: "ટ્રેડ જરૂરિયાતો", tool1Sub: "કોઈપણ દેશ અને પોર્ટ જોડી માટે Required, Conditional અને Verify દસ્તાવેજો શોધો.", tool1Link: "ટ્રેડ લુકઅપ ખોલો →",
    tool2Title: "ભારત રાજ્ય આયાત", tool2Sub: "ભારતીય રાજ્યોમાં મુખ્ય આયાત વસ્તુઓ અને સરકારી પોર્ટલ્સ જુઓ.", tool2Link: "રાજ્ય આયાત જુઓ →",
    tool3Title: "ટ્રેડ આસિસ્ટન્ટ", tool3Sub: "ઇન્કોટર્મ્સ, કાગળો અને CFIA/DGFT નિયમો વિશે પૂછો.", tool3Link: "ટ્રેડ બોટને પૂછો →",
    tool4Title: "ફ્રેઇટ ક્વોટ", tool4Sub: "શિપમેન્ટ ક્વોટ માટે મૂળ પોર્ટ, ગંતવ્ય પોર્ટ અને કન્ટેનર વિગતો આપો.", tool4Link: "ક્વોટ મેળવો →",
    howEyebrow: "આ કેવી રીતે કામ કરે છે", howTitle: "રૂટ પ્લાનિંગથી આગમન સુધી",
    step1Title: "રૂટ પસંદ કરો", step1Sub: "નિકાસ અને આયાત દેશો, પોર્ટ રાજ્ય અને ચોક્કસ પોર્ટ પસંદ કરો.",
    step2Title: "નિયમો ચકાસો", step2Sub: "સત્તાવાર પોર્ટલ મુજબ Required, Conditional અથવા Verify દસ્તાવેજો જુઓ.",
    step3Title: "પૂછો અને મોકલો", step3Sub: "વધુ પ્રશ્નો માટે ટ્રેડ બોટ વાપરો અથવા ફ્રેઇટ ક્વોટ મોકલો.",
    ctaTitle: "શિપિંગ માટે તૈયાર છો?", ctaSub: "તમે શું મોકલી રહ્યા છો, ક્યાં જશે અને ક્યારે નીકળશે તે જણાવો.",
    lookupEyebrow: "ટ્રેડ ઇન્ટેલિજન્સ", lookupTitle: "આયાત અને નિકાસ જરૂરિયાતો",
    lookupSub: "દસ્તાવેજો અને નિયમો જાણવા માટે મૂળ દેશ, ગંતવ્ય દેશ અને ઉત્પાદન દાખલ કરો.",
    routeCardTitle: "રૂટ અને ઉત્પાદન", routeCardSub: "બંને પોર્ટ પસંદ કરો અને તમારા માલની વિગતો લખો.",
    badgeOrigin: "મૂળ સ્થાન", badgeDest: "ગંતવ્ય", exportFrom: "નિકાસ ક્યાંથી", importTo: "આયાત ક્યાં",
    lblOriginCountry: "નિકાસ દેશ", lblOriginRegion: "પોર્ટ રાજ્ય / વિસ્તાર", lblOriginPort: "નિકાસ પોર્ટ",
    lblDestCountry: "આયાત દેશ", lblDestRegion: "પોર્ટ રાજ્ય / વિસ્તાર", lblDestPort: "આયાત પોર્ટ",
    lblCategory: "કેટેગરી", lblProductName: "નિકાસ ઉત્પાદનનું નામ", lblProductDesc: "પેકેજિંગ / વિગતો (વૈકલ્પિક)",
    catPlaceholder: "કેટેગરી પસંદ કરો...", catAgri: "કૃષિ અને મસાલા", catDryFruits: "સૂકા મેવા અને નટ્સ",
    catFood: "ખાદ્ય અને પીણાં", catTextiles: "કાપડ અને વસ્ત્રો", catElectronics: "ઇલેક્ટ્રોનિક્સ અને હાર્ડવેર",
    catMachinery: "ઔદ્યોગિક મશીનરી", catPharma: "ફાર્મા અને રસાયણો", catAuto: "ઓટોમોબાઇલ પાર્ટ્સ", catGeneral: "સામાન્ય માલસામાન",
    phCountry: "દેશનું નામ લખો અથવા પસંદ કરો", phState: "પોર્ટ ધરાવતું રાજ્ય લખો અથવા પસંદ કરો", phPort: "1 પોર્ટ પસંદ કરો અથવા લખો",
    phProductName: "ઉત્પાદનનું નામ લખો અથવા પસંદ કરો", phProductDesc: "દા.ત. 1 કિગ્રા બેગમાં પેક",
    tryLabel: "ઉદાહરણ:", btnFindTrade: "ટ્રેડ જરૂરિયાતો શોધો →", btnAskFollowUp: "ટ્રેડ બોટને પૂછો →",
    importsEyebrow: "ભારત વેપાર સંશોધન", importsTitle: "ભારતમાં સૌથી વધુ આયાત થતી વસ્તુઓ (રાજ્યવાર)",
    importsSub: "મુખ્ય આયાત વસ્તુઓ, પોર્ટ અને સ્ત્રોત દેશો જોવા માટે કોઈપણ ભારતીય રાજ્ય પસંદ કરો.",
    statesSidebarTitle: "ભારતીય રાજ્યો અને કેન્દ્રશાસિત પ્રદેશો", phStateFilter: "રાજ્ય અથવા વસ્તુ શોધો...",
    portalsEyebrow: "સત્તાવાર સરકારી પોર્ટલ્સ", portalsTitle: "ભારતીય વેપાર સંશોધન માટે 5 સત્તાવાર વેબસાઇટ્સ",
    portalsSub: "સરકારી પોર્ટલ્સ પર લાઇવ કોમોડિટી આંકડા, HS કોડ અને નીતિઓ ચકાસો.",
    portal1Desc: "રાજ્યવાર અને વસ્તુવાર ભારતીય વેપાર માહિતી", portal2Desc: "IEC કોડ, આયાત/નિકાસ નીતિ અને લાઇસન્સ",
    portal3Desc: "વન ડિસ્ટ્રિક્ટ વન પ્રોડક્ટ રાજ્યવાર ડિરેક્ટરી", portal4Desc: "HS ટેરિફ, RoO અને મુખ્ય બજારો", portal5Desc: "સત્તાવાર HS-ચેપ્ટર આયાત-નિકાસ આંકડા",
    botEyebrow: "ટ્રેડ આસિસ્ટન્ટ", botTitle: "ટ્રેડ બોટને પૂછો", botSub: "શિપિંગ દસ્તાવેજો, કસ્ટમ્સ નિયમો અને ઇન્કોટર્મ્સ વિશે માર્ગદર્શન મેળવો.",
    suggestedTitle: "સૂચવેલા પ્રશ્નો", sq1: "FOB અને CIF ની તુલના કરો", sq2: "ભારતમાંથી મસાલા નિકાસ કરવા કયા દસ્તાવેજો જોઈએ?",
    sq3: "ગુજરાત પોર્ટ્સમાં મુખ્ય આયાત વસ્તુઓ", sq4: "કન્ટેનર કેવી રીતે પસંદ કરવું?",
    botCardTitle: "ટ્રેડ બોટ સહાયક", botCardSub: "શિપિંગ દસ્તાવેજો • કસ્ટમ્સ • ઇન્કોટર્મ્સ", btnNewChat: "+ નવી ચેટ",
    chatWelcome: "તમે શું શિપ કરી રહ્યા છો? તમારું મૂળ, ગંતવ્ય અને માલ જણાવો અથવા સૂચવેલો પ્રશ્ન પસંદ કરો.",
    phChatInput: "કોઈપણ વેપાર પ્રશ્ન પૂછો...", btnSend: "મોકલો ↑", chatNote: "હંમેશા સંબંધિત કસ્ટમ્સ ઓથોરિટી સાથે ખાતરી કરો.",
    quoteEyebrow: "ફ્રેઇટ ક્વોટ", quoteTitle: "શિપિંગ ક્વોટ વિનંતી", quoteSub: "તમારો રૂટ, કાર્ગો વિગતો અને સમય શેર કરો.",
    quoteCardTitle: "શિપમેન્ટ વિગતો", lblQuoteOrigin: "મૂળ પોર્ટ", lblQuoteDest: "ગંતવ્ય પોર્ટ",
    lblQuoteContainer: "કન્ટેનર પ્રકાર", lblQuoteCount: "કન્ટેનર સંખ્યા", lblQuoteCargo: "કાર્ગો વિગત",
    lblQuoteDate: "કાર્ગો તૈયાર તારીખ", lblQuoteCompany: "કંપનીનું નામ", lblQuoteEmail: "કામનો ઇમેઇલ",
    phQuoteOrigin: "દા.ત. મુન્દ્રા, ભારત", phQuoteDest: "દા.ત. ટોરોન્ટો, કેનેડા", phQuoteCount: "દા.ત. 1",
    phQuoteCargo: "દા.ત. પેલેટ પેક્ડ ફૂડ", phQuoteCompany: "કંપનીનું નામ લખો", phQuoteEmail: "name@company.com",
    quoteDisclaimer: "આ વિનંતી બુકિંગ નથી.", btnQuoteSubmit: "ક્વોટ વિનંતી મોકલો →",
    beforeReqTitle: "વિનંતી પહેલાં", tipRouteTitle: "રૂટ", tipRouteSub: "તમારા મૂળ અને ગંતવ્ય પોર્ટ તૈયાર રાખો.",
    tipCargoTitle: "કાર્ગો", tipCargoSub: "કુલ વજન, માપ અને તાપમાનની જરૂરિયાત જાણો.",
    tipTimingTitle: "સમય", tipTimingSub: "તમારો માલ ક્યારે ઉપલબ્ધ થશે તેની તારીખ લખો.",
    footerDisclaimer: "માત્ર સામાન્ય માર્ગદર્શન. સત્તાવાર સ્ત્રોતો અથવા લાઇસન્સ ધરાવતા કસ્ટમ્સ બ્રોકર પાસેથી ખાતરી કરો."
  }
};

const langSelect = document.getElementById("langSelect");
let currentLang = localStorage.getItem("trade_bot_lang") || "en";

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "en";
  localStorage.setItem("trade_bot_lang", currentLang);
  document.documentElement.lang = currentLang;
  if (langSelect) langSelect.value = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
}
applyLanguage(currentLang);
langSelect?.addEventListener("change", () => applyLanguage(langSelect.value));

document.querySelectorAll("[data-view]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchView(el.dataset.view);
  });
  if (el.getAttribute("role") === "button") {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.click();
      }
    });
  }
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
      body: JSON.stringify({ originCountry, originRegion, originPort, destCountry, destRegion, destPort, category, product, language: currentLang }),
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

function updatePortListForState(countryName, stateName, portListEl, portInputEl) {
  const stateMap = PORT_STATES_BY_COUNTRY[countryName.trim()] || {};
  const ports = stateMap[stateName.trim()] || [];
  portListEl.innerHTML = "";
  for (const p of ports) {
    const opt = document.createElement("option");
    opt.value = p;
    portListEl.appendChild(opt);
  }
  portInputEl.placeholder = ports.length > 0 ? `Choose 1 port (${ports.length} in state)` : "Type port name (optional)";
}

function updatePortStateOptions(countryName, stateListEl, stateInputEl, portListEl, portInputEl) {
  const stateMap = PORT_STATES_BY_COUNTRY[countryName.trim()] || {};
  const states = Object.keys(stateMap);
  stateListEl.innerHTML = "";
  for (const s of states) {
    const opt = document.createElement("option");
    opt.value = s;
    stateListEl.appendChild(opt);
  }
  stateInputEl.placeholder = states.length > 0 ? `Select port state (${states.length} available)` : "Type port state / region (optional)";
  updatePortListForState(countryName, stateInputEl.value, portListEl, portInputEl);
}

function updateProductOptions(category) {
  const items = PRODUCTS_BY_CATEGORY[category] || [];
  productNameListEl.innerHTML = "";
  for (const item of items) {
    const opt = document.createElement("option");
    opt.value = item;
    productNameListEl.appendChild(opt);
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
  const cacheKey = `${currentLang}:${stateName}`;
  if (!forceRefresh && stateImportsCache.has(cacheKey)) {
    renderIndiaStateDetail(stateName, stateImportsCache.get(cacheKey));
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
      body: JSON.stringify({ state: stateName, language: currentLang }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    stateImportsCache.set(cacheKey, data);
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
      body: JSON.stringify({ question: q, language: currentLang }),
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
  if (!statusDot || !statusText) return;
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
    if (!stateImportsCache.has(`${currentLang}:${activeIndiaState}`)) {
      loadIndiaStateImports(activeIndiaState);
    }
  });
});
