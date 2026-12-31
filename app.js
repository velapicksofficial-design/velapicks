/* VelaPicks Core Engine — 5-Layer GitHub Sync, Auto-Tagger, Ayat AI & Multi-Store UI */
const VP_STORAGE_KEY = "velapicks_master_state_v2";
const VP_GH_KEY = "velapicks_github_cfg_v2";
const VP_PENDING_KEY = "velapicks_pending_sync_v2";

const CATEGORIES_20 = [
  "All Categories", "Electronics & Audio", "Mobile & Accessories", "Laptops & PC",
  "Gaming & Consoles", "Smart Home & Lighting", "Home & Kitchen", "Fashion & Apparel",
  "Watches & Jewelry", "Beauty & Skincare", "Health & Fitness", "Software & SaaS",
  "AI Tools & Cloud", "Toys & Kids", "Sports & Outdoors", "Automotive & Tools",
  "Books & Courses", "Travel & Luggage", "Pet Supplies", "Office & Stationery"
];

const HERO_FALLBACK_SVGS = [
  "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 1200 400'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23031712'/%3E%3Cstop offset='100%25' stop-color='%230A362A'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1200' height='400' fill='url(%23a)'/%3E%3Ccircle cx='980' cy='200' r='160' fill='%23E5C158' fill-opacity='0.14'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 1200 400'%3E%3Crect width='1200' height='400' fill='%2305281E'/%3E%3Ccircle cx='950' cy='180' r='140' fill='%2334D399' fill-opacity='0.16'/%3E%3C/svg%3E",
  "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 1200 400'%3E%3Crect width='1200' height='400' fill='%23031712'/%3E%3Crect x='820' y='60' width='260' height='260' rx='40' fill='%23E5C158' fill-opacity='0.12'/%3E%3C/svg%3E"
];

const CARD_BACKUP_SVG = "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='%2305281E'/%3E%3Crect x='20' y='20' width='560' height='320' rx='20' fill='none' stroke='%23E5C158' stroke-opacity='0.35' stroke-width='2'/%3E%3Cpath d='M255 120L300 210L345 120H322L300 165L278 120H255Z' fill='%23E5C158'/%3E%3Ctext x='300' y='255' fill='%23F8FAFC' font-family='sans-serif' font-size='20' font-weight='bold' text-anchor='middle'%3EVelaPicks Verified Deal%3C/text%3E%3C/svg%3E";

const I18N_DICT = {
  en: { language: "Language", playEarn: "Play & Earn Coins", dailyCheckIn: "Daily Check-In (+50 🪙)", advertise: "Advertise With Us", requestDeal: "Request a Deal", reviews: "Verified Reviews" },
  bn: { language: "ভাষা নির্বাচন", playEarn: "গেম খেলে কয়েন জিতুন", dailyCheckIn: "ডেইলি চেক-ইন (+৫০ 🪙)", advertise: "বিজ্ঞাপন দিন", requestDeal: "ডিল রিকোয়েস্ট করুন", reviews: "ভেরিফাইড রিভিউ" },
  ar: { language: "اللغة", playEarn: "العب واربح العملات", dailyCheckIn: "تسجيل الدخول اليومي (+50 🪙)", advertise: "أعلن معنا", requestDeal: "اطلب عرضاً", reviews: "تقييمات موثقة" },
  es: { language: "Idioma", playEarn: "Juega y Gana Monedas", dailyCheckIn: "Registro Diario (+50 🪙)", advertise: "Anúnciate Aquí", requestDeal: "Solicitar Oferta", reviews: "Reseñas Verificadas" },
  fr: { language: "Langue", playEarn: "Jouer et Gagner", dailyCheckIn: "Bonus Quotidien (+50 🪙)", advertise: "Publicité", requestDeal: "Demander une Offre", reviews: "Avis Vérifiés" },
  pt: { language: "Idioma", playEarn: "Jogue e Ganhe Moedas", dailyCheckIn: "Check-in Diário (+50 🪙)", advertise: "Anuncie Conosco", requestDeal: "Pedir Oferta", reviews: "Avaliações Verificadas" },
  hi: { language: "भाषा", playEarn: "खेलें और कॉइन जीतें", dailyCheckIn: "डेली चेक-इन (+50 🪙)", advertise: "विज्ञापन दें", requestDeal: "डील का अनुरोध करें", reviews: "सत्यापित समीक्षाएं" },
  de: { language: "Sprache", playEarn: "Spielen & Münzen Verdienen", dailyCheckIn: "Täglicher Check-In (+50 🪙)", advertise: "Werben Sie bei uns", requestDeal: "Deal Anfragen", reviews: "Verifizierte Bewertungen" }
};

let appState = {
  meta: {
    brandName: "VelaPicks",
    tagline: "Curated Global Deals & Rewards",
    contactEmail: "velapicksofficial@gmail.com",
    bdtRate: 120,
    amazonTag: "velapicks0a-20",
    darazId: "171412431",
    ownerPin: "2026",
    switches: { socialProof: true, autoHideExpired: true, ayatAutoApprove: true, miniGames: true }
  },
  customStores: [
    { name: "Amazon", domain: "amazon.com", param: "tag=velapicks0a-20" },
    { name: "Daraz", domain: "daraz.com.bd", param: "aff_id=171412431" },
    { name: "AliExpress", domain: "aliexpress.com", param: "aff_platform=velapicks" },
    { name: "Temu", domain: "temu.com", param: "refer_id=velapicks" },
    { name: "eBay", domain: "ebay.com", param: "campid=velapicks" },
    { name: "ClickBank", domain: "clickbank.net", param: "hop=velapicks" },
    { name: "Impact", domain: "impact.com", param: "irclickid=velapicks" }
  ],
  deals: [],
  sponsoredAds: [],
  dealRequests: [],
  reviews: []
};

let uiState = {
  currency: localStorage.getItem("vp_currency") || "USD",
  theme: localStorage.getItem("vp_theme") || "night",
  lang: localStorage.getItem("vp_lang") || "en",
  activeStore: "ALL",
  activeCategory: "All Categories",
  modeFilter: "all",
  searchQuery: "",
  slideIndex: 0
};

let deferredInstallPrompt = null;
let heroInterval = null;
let socialInterval = null;

function sanitizeToken(raw) {
  return String(raw || "").replace(/[^\x21-\x7E]/g, "").trim();
}

function getGithubConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(VP_GH_KEY) || "{}");
    return {
      user: (saved.user || "velapicksofficial-design").trim(),
      repo: (saved.repo || "velapicks").trim().replace(/\s+/g, ""),
      branch: (saved.branch || "main").trim(),
      token: sanitizeToken(saved.token || "")
    };
  } catch (e) {
    return { user: "velapicksofficial-design", repo: "velapicks", branch: "main", token: "" };
  }
}
function saveLocalState(markPending) {
  localStorage.setItem(VP_STORAGE_KEY, JSON.stringify(appState));
  if (markPending) {
    localStorage.setItem(VP_PENDING_KEY, "1");
    updateSyncBanner();
  }
}

function updateSyncBanner() {
  const banner = document.getElementById("syncBanner");
  if (!banner) return;
  const hasPending = localStorage.getItem(VP_PENDING_KEY) === "1";
  banner.classList.toggle("hidden", !hasPending);
}

function checkMagicRecoveryHash() {
  const hash = window.location.hash || "";
  if (!hash.startsWith("#recover=")) return false;
  try {
    const encoded = decodeURIComponent(hash.slice(9));
    const jsonStr = decodeURIComponent(escape(atob(encoded)));
    const payload = JSON.parse(jsonStr);
    if (payload.gh) localStorage.setItem(VP_GH_KEY, JSON.stringify(payload.gh));
    if (payload.state) {
      appState = Object.assign({}, appState, payload.state);
      localStorage.setItem(VP_STORAGE_KEY, JSON.stringify(appState));
    }
    history.replaceState(null, "", window.location.pathname + window.location.search);
    showActionToast("Magic Recovery Link Restored!");
    return true;
  } catch (e) {
    return false;
  }
}

async function initApp() {
  checkMagicRecoveryHash();
  applyTheme(uiState.theme);
  applyLanguage(uiState.lang);
  updateCurrencyUI();
  if (typeof window.updateCoinUI === "function") window.updateCoinUI();

  const cached = localStorage.getItem(VP_STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      appState = Object.assign({}, appState, parsed);
    } catch (e) {}
  }

  try {
    const res = await fetch(`data.json?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const remoteData = await res.json();
      if (!cached || localStorage.getItem(VP_PENDING_KEY) !== "1") {
        appState = Object.assign({}, appState, remoteData);
        saveLocalState(false);
      }
    }
  } catch (e) {}

  syncBrandText();
  populateSelects();
  renderFilterBars();
  renderDeals();
  renderReviewsList();
  updateSyncBanner();
  startHeroAutoPlay();
  startSocialProofLoop();
  registerServiceWorker();
  initAyatWelcome();
}

function syncBrandText() {
  const name = (appState.meta && appState.meta.brandName) || "VelaPicks";
  const h = document.getElementById("brandNameHeader");
  const d = document.getElementById("brandNameDrawer");
  if (h) h.textContent = name;
  if (d) d.textContent = name;
  document.title = `${name} — Curated Global Deals & Rewards`;
}

function toggleDrawer(open) {
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", open ? "false" : "true");
  backdrop.classList.toggle("hidden", !open);
  updateScrollLock();
}

function drawerAction(fn) {
  toggleDrawer(false);
  if (typeof fn === "function") fn();
}
function updateScrollLock() {
  const drawerOpen = document.getElementById("sideDrawer")?.classList.contains("open");
  const anyModalOpen = Array.from(document.querySelectorAll(".modal-box")).some((m) => !m.classList.contains("hidden"));
  document.body.classList.toggle("scroll-locked", Boolean(drawerOpen || anyModalOpen));
}

function openModal(modalId) {
  closeAllModals(true);
  const modal = document.getElementById(modalId);
  const backdrop = document.getElementById("modalBackdrop");
  if (!modal || !backdrop) return;
  modal.classList.remove("hidden");
  backdrop.classList.remove("hidden");
  if (modalId === "gamesModal" && typeof window.switchGameTab === "function") {
    window.switchGameTab("checkin", document.querySelector(".game-tab"));
  }
  updateScrollLock();
}

function closeAllModals(keepLockCheck) {
  document.querySelectorAll(".modal-box").forEach((m) => m.classList.add("hidden"));
  const backdrop = document.getElementById("modalBackdrop");
  if (backdrop) backdrop.classList.add("hidden");
  if (!keepLockCheck) updateScrollLock();
}

function toggleTheme() {
  uiState.theme = uiState.theme === "night" ? "light" : "night";
  localStorage.setItem("vp_theme", uiState.theme);
  applyTheme(uiState.theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("headerThemeBtn");
  if (btn) btn.textContent = theme === "night" ? "☀️" : "🌙";
}

function toggleCurrency() {
  uiState.currency = uiState.currency === "USD" ? "BDT" : "USD";
  localStorage.setItem("vp_currency", uiState.currency);
  updateCurrencyUI();
  renderDeals();
}

function updateCurrencyUI() {
  const btn = document.getElementById("headerCurrencyBtn");
  if (btn) btn.textContent = uiState.currency === "USD" ? "$ USD" : "৳ BDT";
}

function formatMoney(usdAmount) {
  const num = Number(usdAmount) || 0;
  if (uiState.currency === "BDT") {
    const rate = Number(appState.meta?.bdtRate) || 120;
    return `৳${Math.round(num * rate).toLocaleString("en-US")}`;
  }
  return `$${num.toFixed(2)}`;
}

function setLanguage(lang) {
  uiState.lang = lang;
  localStorage.setItem("vp_lang", lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  const sel = document.getElementById("drawerLangSelect");
  if (sel) sel.value = lang;
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", lang);
  const pack = I18N_DICT[lang] || I18N_DICT.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (pack[key]) el.textContent = pack[key];
  });
}

function showActionToast(msg) {
  const toast = document.getElementById("actionToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showActionToast(successMsg || "Copied!"));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showActionToast(successMsg || "Copied!");
  }
}
function copyFromEl(elId) {
  const el = document.getElementById(elId);
  if (el) copyText(el.value || el.textContent, "Caption Copied!");
}

/* Hero Slider */
function startHeroAutoPlay() {
  clearInterval(heroInterval);
  heroInterval = setInterval(() => moveSlide(1), 6000);
}

function moveSlide(step) {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;
  uiState.slideIndex = (uiState.slideIndex + step + slides.length) % slides.length;
  goToSlide(uiState.slideIndex);
}

function goToSlide(idx) {
  uiState.slideIndex = idx;
  document.querySelectorAll(".hero-slide").forEach((s, i) => s.classList.toggle("active", i === idx));
  document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
}

function handleHeroImgError(imgEl, idx) {
  if (!imgEl.dataset.triedFallback && imgEl.dataset.fallback) {
    imgEl.dataset.triedFallback = "1";
    imgEl.src = imgEl.dataset.fallback;
  } else {
    imgEl.src = HERO_FALLBACK_SVGS[idx] || HERO_FALLBACK_SVGS[0];
  }
}

/* Filters & Rendering */
function populateSelects() {
  const catOpts = CATEGORIES_20.filter((c) => c !== "All Categories")
    .map((c) => `<option value="${c}">${c}</option>`).join("");
  const advCat = document.getElementById("advCategory");
  const dealCat = document.getElementById("dealCatSelect");
  if (advCat) advCat.innerHTML = catOpts;
  if (dealCat) dealCat.innerHTML = catOpts;

  const storeSel = document.getElementById("dealStoreSelect");
  if (storeSel) {
    const stores = (appState.customStores || []).map((s) => `<option value="${s.name}">${s.name}</option>`).join("");
    storeSel.innerHTML = stores + `<option value="Other">Other Store</option>`;
  }
}

function renderFilterBars() {
  const storeBar = document.getElementById("storeFilterBar");
  const catBar = document.getElementById("categoryFilterBar");
  if (storeBar) {
    const stores = ["ALL", ...(appState.customStores || []).map((s) => s.name)];
    storeBar.innerHTML = stores.map((st) => `
      <button type="button" class="filter-chip ${uiState.activeStore === st ? "active" : ""}" onclick="setStoreFilter('${st}')">
        ${st === "ALL" ? "🌐 All Stores" : st}
      </button>
    `).join("");
  }
  if (catBar) {
    catBar.innerHTML = CATEGORIES_20.map((cat) => `
      <button type="button" class="filter-chip ${uiState.activeCategory === cat ? "active" : ""}" onclick="setCategoryFilter('${cat.replace(/'/g, "\\'")}')">
        ${cat}
      </button>
    `).join("");
  }
}

function setStoreFilter(storeName) {
  uiState.activeStore = storeName;
  renderFilterBars();
  renderDeals();
}

function setCategoryFilter(catName) {
  uiState.activeCategory = catName;
  renderFilterBars();
  renderDeals();
}

function filterByMode(mode) {
  uiState.modeFilter = mode;
  renderDeals();
  document.getElementById("dealsGrid")?.scrollIntoView({ behavior: "smooth" });
}

function handleSearch(val) {
  uiState.searchQuery = String(val || "").trim().toLowerCase();
  renderDeals();
}

function resetFilters() {
  uiState.activeStore = "ALL";
  uiState.activeCategory = "All Categories";
  uiState.modeFilter = "all";
  uiState.searchQuery = "";
  const sInput = document.getElementById("searchInput");
  if (sInput) sInput.value = "";
  renderFilterBars();
  renderDeals();
}
function setDockTab(tab) {
  document.querySelectorAll(".dock-item").forEach((el) => el.classList.remove("active"));
  if (tab === "home") {
    document.getElementById("dockHome")?.classList.add("active");
    resetFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (tab === "flash") {
    document.getElementById("dockFlash")?.classList.add("active");
    filterByMode("flash");
  } else if (tab === "games") {
    document.getElementById("dockGames")?.classList.add("active");
    openModal("gamesModal");
  } else if (tab === "ayat") {
    document.getElementById("dockAyat")?.classList.add("active");
    openModal("ayatModal");
  }
}

function getFilteredDeals() {
  const now = Date.now();
  const autoHide = appState.meta?.switches?.autoHideExpired !== false;
  return (appState.deals || []).filter((d) => {
    if (autoHide && d.expiresAt && new Date(d.expiresAt).getTime() < now) return false;
    if (uiState.activeStore !== "ALL" && d.store !== uiState.activeStore) return false;
    if (uiState.activeCategory !== "All Categories" && d.category !== uiState.activeCategory) return false;
    if (uiState.modeFilter === "flash" && !d.isFlash) return false;
    if (uiState.modeFilter === "vip" && !(Number(d.coinCost) > 0)) return false;
    if (uiState.searchQuery) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.coupon || ""}`.toLowerCase();
      if (!hay.includes(uiState.searchQuery)) return false;
    }
    return true;
  });
}

function renderDeals() {
  const grid = document.getElementById("dealsGrid");
  const empty = document.getElementById("emptyDealsState");
  const counter = document.getElementById("dealCounterText");
  if (!grid) return;

  const list = getFilteredDeals();
  if (counter) counter.textContent = `Showing ${list.length} Verified Deal${list.length === 1 ? "" : "s"}`;

  if (!list.length) {
    grid.innerHTML = "";
    empty?.classList.remove("hidden");
    return;
  }
  empty?.classList.add("hidden");

  grid.innerHTML = list.map((deal) => {
    const sale = Number(deal.salePrice) || 0;
    const orig = Number(deal.origPrice) || sale;
    const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
    const saved = Math.max(0, orig - sale);
    const claimed = Math.min(99, Math.max(15, Number(deal.claimedPct) || 75));
    const coinCost = Number(deal.coinCost) || 0;
    const unlocked = coinCost === 0 || (typeof window.isDealUnlocked === "function" && window.isDealUnlocked(deal.id));
    const safeImg = deal.image && deal.image.startsWith("http") ? deal.image : CARD_BACKUP_SVG;

    return `
      <article class="deal-card">
        <div class="deal-media">
          <img src="${safeImg}" alt="${escapeHtml(deal.title)}" loading="lazy" onerror="this.onerror=null;this.src='${CARD_BACKUP_SVG}';">
          ${pct > 0 ? `<span class="badge-discount">-${pct}% OFF</span>` : ""}
          <span class="badge-store">${escapeHtml(deal.store)}</span>
          ${deal.isVerified !== false ? `<span class="badge-verified">✔ Verified</span>` : ""}
          ${coinCost > 0 ? `<span class="badge-vip">${unlocked ? "🔓 VIP Unlocked" : `🪙 ${coinCost} VIP`}</span>` : ""}
        </div>
        <div class="deal-body">
          <div class="deal-cat-tag">${escapeHtml(deal.category || "Global Pick")}</div>
          <h3 class="deal-title">${escapeHtml(deal.title)}</h3>
          <div class="price-row">
            <span class="price-sale">${formatMoney(sale)}</span>
            ${orig > sale ? `<span class="price-orig">${formatMoney(orig)}</span>` : ""}
            ${saved > 0 ? `<span class="savings-pill">Save ${formatMoney(saved)}</span>` : ""}
          </div>
          <div class="claimed-wrap">
            <div class="claimed-meta"><span>🔥 ${claimed}% Claimed</span><span>Limited Stock</span></div>
            <div class="claimed-bar"><div class="claimed-fill" style="width:${claimed}%"></div></div>
          </div>
          ${deal.coupon ? `
            <div class="coupon-strip">
              <span>Code: <span class="coupon-code">${unlocked ? escapeHtml(deal.coupon) : "••••••"}</span></span>
              ${unlocked
                ? `<button type="button" class="btn-gold-xs" onclick="copyText('${escapeHtml(deal.coupon)}', 'Coupon ${escapeHtml(deal.coupon)} Copied!')">Copy</button>`
                : `<button type="button" class="btn-gold-xs" onclick="unlockVipDeal('${deal.id}', ${coinCost})">Unlock (${coinCost}🪙)</button>`}
            </div>
          ` : ""}
          <div class="card-actions">
            ${unlocked
              ? `<a href="${escapeHtml(applyAffiliateTag(deal.url))}" target="_blank" rel="noopener noreferrer sponsored" class="btn-gold">Get Deal ↗</a>`
              : `<button type="button" class="btn-gold" onclick="unlockVipDeal('${deal.id}', ${coinCost})">Unlock VIP (${coinCost} 🪙)</button>`}
            <button type="button" class="btn-glass" onclick="openQuickView('${deal.id}')" title="Savings Breakdown">Details</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function openQuickView(dealId) {
  const deal = (appState.deals || []).find((d) => d.id === dealId);
  const body = document.getElementById("quickViewBody");
  if (!deal || !body) return;

  const sale = Number(deal.salePrice) || 0;
  const orig = Number(deal.origPrice) || sale;
  const saved = Math.max(0, orig - sale);
  const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
  const safeImg = deal.image && deal.image.startsWith("http") ? deal.image : CARD_BACKUP_SVG;
  const taggedUrl = applyAffiliateTag(deal.url);

  body.innerHTML = `
    <div class="qv-grid">
      <img class="qv-img" src="${safeImg}" alt="${escapeHtml(deal.title)}" onerror="this.onerror=null;this.src='${CARD_BACKUP_SVG}';">
      <div>
        <span class="deal-cat-tag">${escapeHtml(deal.store)} • ${escapeHtml(deal.category)}</span>
        <h3 id="qvTitle" style="margin:6px 0;">${escapeHtml(deal.title)}</h3>
        <div class="price-row">
          <span class="price-sale">${formatMoney(sale)}</span>
          ${orig > sale ? `<span class="price-orig">${formatMoney(orig)}</span>` : ""}
        </div>
        <div class="savings-box">
          <strong>💰 Total Savings Breakdown</strong>
          <div class="savings-line"><span>Retail Price:</span><span>${formatMoney(orig)}</span></div>
          <div class="savings-line"><span>VelaPicks Deal Price:</span><span>${formatMoney(sale)}</span></div>
          <div class="savings-line mint-text"><strong>Instant Cash Saved (${pct}%):</strong><strong>${formatMoney(saved)}</strong></div>
        </div>
        ${deal.coupon ? `<p class="mt-8" style="font-size:0.82rem;">Promo Code: <strong class="coupon-code">${escapeHtml(deal.coupon)}</strong></p>` : ""}
        <div class="mt-12" style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${escapeHtml(taggedUrl)}" target="_blank" rel="noopener noreferrer sponsored" class="btn-gold">Claim Offer on ${escapeHtml(deal.store)} ↗</a>
          <button type="button" class="btn-outline-gold" onclick="copyText('${escapeHtml(taggedUrl)}', 'Deal Link Copied!')">Share Link</button>
        </div>
      </div>
    </div>
  `;
  openModal("quickViewModal");
}

/* Smart Affiliate Auto-Tagger */
function detectStoreFromUrl(url) {
  const low = String(url || "").toLowerCase();
  if (low.includes("amazon.") || low.includes("amzn.")) return "Amazon";
  if (low.includes("daraz.")) return "Daraz";
  if (low.includes("aliexpress.")) return "AliExpress";
  if (low.includes("temu.")) return "Temu";
  if (low.includes("ebay.")) return "eBay";
  if (low.includes("clickbank.")) return "ClickBank";
  if (low.includes("impact.")) return "Impact";
  const matched = (appState.customStores || []).find((s) => s.domain && low.includes(s.domain.toLowerCase()));
  return matched ? matched.name : "Other";
}

function applyAffiliateTag(rawUrl) {
  const clean = String(rawUrl || "").trim();
  if (!clean) return "#";
  try {
    const u = new URL(clean);
    const host = u.hostname.toLowerCase();
    const amzTag = (appState.meta?.amazonTag || "velapicks0a-20").trim();
    const darazId = (appState.meta?.darazId || "171412431").trim();

    if (host.includes("amazon.") || host.includes("amzn.")) {
      if (!u.searchParams.has("tag")) u.searchParams.set("tag", amzTag);
      return u.toString();
    }
    if (host.includes("daraz.")) {
      if (!u.searchParams.has("aff_id")) u.searchParams.set("aff_id", darazId);
      return u.toString();
    }
    const custom = (appState.customStores || []).find((s) => s.domain && host.includes(s.domain.toLowerCase()));
    if (custom && custom.param && custom.param.includes("=")) {
      const [k, v] = custom.param.split("=");
      if (k && !u.searchParams.has(k.trim())) u.searchParams.set(k.trim(), (v || "").trim());
    }
    return u.toString();
  } catch (e) {
    return clean;
  }
}

function previewAutoTag(url) {
  const bar = document.getElementById("autoTagPreview");
  const storeSel = document.getElementById("dealStoreSelect");
  if (!bar) return;
  if (!url) {
    bar.textContent = "Smart Auto-Tagger ready: Paste Amazon, Daraz, AliExpress, Temu, eBay, or any store URL.";
    return;
  }
  const detected = detectStoreFromUrl(url);
  if (storeSel) storeSel.value = detected;
  bar.textContent = `✔ Detected: ${detected} → Tagged URL: ${applyAffiliateTag(url)}`;
}
/* Ayat AI Concierge & Scam-Shield Guard */
function scanUrlSafety(urlStr) {
  const raw = String(urlStr || "").trim();
  if (!raw.startsWith("https://")) {
    return { safe: false, reason: "Blocked: Link must use secure HTTPS protocol." };
  }
  const badPatterns = ["bit.ly", "tinyurl", ".exe", ".apk", "phish", "malware", "free-money", "hack"];
  const low = raw.toLowerCase();
  if (badPatterns.some((p) => low.includes(p))) {
    return { safe: false, reason: "Flagged: Suspicious redirect or unsafe file extension detected." };
  }
  return { safe: true, reason: "Verified HTTPS destination passed Ayat AI Scam-Shield." };
}

function initAyatWelcome() {
  const box = document.getElementById("ayatChatBox");
  if (!box || box.children.length > 0) return;
  appendAyatMsg("bot", "Assalamu Alaikum & Welcome! I am Ayat, your VelaPicks AI Concierge & Scam-Shield Guard. Ask me for top deals, coin tips, or paste any URL to scan its safety.");
}

function appendAyatMsg(role, text) {
  const box = document.getElementById("ayatChatBox");
  if (!box) return;
  const div = document.createElement("div");
  div.className = `ayat-msg ${role}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function askAyatPreset(promptText) {
  const input = document.getElementById("ayatInput");
  if (input) input.value = promptText;
  sendAyatMessage(new Event("submit"));
}

function sendAyatMessage(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById("ayatInput");
  const q = String(input?.value || "").trim();
  if (!q) return;
  appendAyatMsg("user", q);
  if (input) input.value = "";

  const low = q.toLowerCase();
  let reply = "";
  if (low.includes("http://") || low.includes("https://")) {
    const urlMatch = q.match(/https?:\/\/[^\s]+/i);
    const check = scanUrlSafety(urlMatch ? urlMatch[0] : q);
    reply = check.safe ? `🛡️ SAFE: ${check.reason}` : `⚠️ WARNING: ${check.reason}`;
  } else if (low.includes("coin") || low.includes("earn") || low.includes("game")) {
    reply = `🪙 You currently have ${window.getVelaCoins()} VelaCoins! Claim +50 🪙 in Daily Check-In, spin the Lucky Wheel, or play Gold Vault to unlock VIP deals.`;
  } else if (low.includes("best") || low.includes("deal") || low.includes("flash")) {
    const top = (appState.deals || [])[0];
    reply = top
      ? `🔥 Top Verified Pick right now: "${top.title}" at ${formatMoney(top.salePrice)} on ${top.store} (Code: ${top.coupon || "No code needed"}).`
      : "Browse our Flash Deals tab for today's highest-discount verified offers!";
  } else if (low.includes("contact") || low.includes("email") || low.includes("support")) {
    reply = "📧 Official Support & Brand Partnerships: velapicksofficial@gmail.com";
  } else {
    reply = `I found ${(appState.deals || []).length} verified deals across ${(appState.customStores || []).length} global stores. Use the search bar or store chips above, or paste any product URL here for an instant Scam-Shield check!`;
  }
  setTimeout(() => appendAyatMsg("bot", reply), 260);
}

/* Visitor Forms: Advertise, Request Deal, Reviews */
function submitSponsoredAd(e) {
  e.preventDefault();
  const brand = document.getElementById("advBrand").value.trim();
  const title = document.getElementById("advTitleInput").value.trim();
  const url = document.getElementById("advUrl").value.trim();
  const salePrice = parseFloat(document.getElementById("advPrice").value) || 0;
  const origPrice = parseFloat(document.getElementById("advOrigPrice").value) || salePrice;
  const coupon = document.getElementById("advCoupon").value.trim();
  const category = document.getElementById("advCategory").value;
  const image = document.getElementById("advImg").value.trim();
  const email = document.getElementById("advEmail").value.trim();

  const scan = scanUrlSafety(url);
  if (!scan.safe) {
    showActionToast(`Ayat AI Guard: ${scan.reason}`);
    return;
  }

  const autoApprove = appState.meta?.switches?.ayatAutoApprove !== false;
  const adRecord = {
    id: "ad-" + Date.now(),
    brand, title, url, salePrice, origPrice, coupon, category, image, email,
    status: autoApprove ? "Approved & Live" : "Pending Review",
    createdAt: new Date().toISOString()
  };
  appState.sponsoredAds = appState.sponsoredAds || [];
  appState.sponsoredAds.unshift(adRecord);

  if (autoApprove) {
    appState.deals.unshift({
      id: "vp-" + Date.now(),
      title: `[Sponsored] ${brand} — ${title}`,
      store: detectStoreFromUrl(url),
      category, salePrice, origPrice, coupon, url, image,
      claimedPct: 45, isFlash: false, isVerified: true, coinCost: 0,
      expiresAt: "2027-12-31T23:59:59Z"
    });
    renderDeals();
  }
  saveLocalState(true);
  syncNow(false);
  e.target.reset();
  closeAllModals();
  showActionToast(autoApprove ? "🛡️ Ayat AI Verified! Your ad is now LIVE." : "Submitted for Owner Review.");
}
function submitDealRequest(e) {
  e.preventDefault();
  const product = document.getElementById("reqProduct").value.trim();
  const store = document.getElementById("reqStore").value;
  const targetPrice = parseFloat(document.getElementById("reqTargetPrice").value) || 0;
  const contact = document.getElementById("reqContact").value.trim();

  appState.dealRequests = appState.dealRequests || [];
  appState.dealRequests.unshift({
    id: "req-" + Date.now(),
    product, store, targetPrice, contact,
    createdAt: new Date().toISOString()
  });
  saveLocalState(true);
  syncNow(false);
  e.target.reset();
  closeAllModals();
  showActionToast("✔ Deal Request Logged! Ayat AI is hunting the best price.");
}

function renderReviewsList() {
  const box = document.getElementById("reviewsList");
  if (!box) return;
  const list = appState.reviews || [];
  box.innerHTML = list.map((r) => `
    <div class="review-card">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
        <strong>${escapeHtml(r.name)}</strong>
        <span>${"⭐".repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)))}</span>
      </div>
      <p class="muted-sm" style="margin:0;">${escapeHtml(r.comment)}</p>
    </div>
  `).join("");
}

function submitUserReview(e) {
  e.preventDefault();
  const name = document.getElementById("revName").value.trim();
  const rating = parseInt(document.getElementById("revRating").value, 10) || 5;
  const comment = document.getElementById("revComment").value.trim();
  appState.reviews = appState.reviews || [];
  appState.reviews.unshift({ name, rating, comment });
  saveLocalState(true);
  renderReviewsList();
  e.target.reset();
  showActionToast("⭐ Thank you! Your verified review is live.");
}

/* Live Social Proof Toast */
function startSocialProofLoop() {
  clearInterval(socialInterval);
  const samples = [
    "🌍 Sarah (UK) just copied promo code VELASONIC20",
    "🇧🇩 Rafiq (Dhaka) won +50 🪙 in Lucky Spin",
    "🇺🇸 Alex (Texas) unlocked VIP SaaS Bundle",
    "🇦🇪 Nadia (Dubai) saved $121.99 on Sony XM5",
    "🇧🇷 Lucas (São Paulo) claimed Daily Check-In +50 🪙"
  ];
  let idx = 0;
  socialInterval = setInterval(() => {
    if (appState.meta?.switches?.socialProof === false) return;
    const toast = document.getElementById("socialProofToast");
    if (!toast) return;
    toast.textContent = samples[idx % samples.length];
    idx += 1;
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 4200);
  }, 14000);
}

/* Owner Command Center & PIN Auth */
function openOwnerAuth() {
  document.getElementById("ownerPinInput").value = "";
  openModal("ownerPinModal");
}

function verifyOwnerPin(e) {
  e.preventDefault();
  const entered = document.getElementById("ownerPinInput").value.trim();
  const actual = String(appState.meta?.ownerPin || "2026").trim();
  if (entered !== actual) {
    showActionToast("❌ Invalid Owner PIN!");
    return;
  }
  loadOwnerDashboardUI();
  openModal("ownerModal");
}

function switchOwnerTab(paneName, btnEl) {
  document.querySelectorAll(".owner-tab").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  document.querySelectorAll(".owner-pane").forEach((p) => p.classList.add("hidden"));
  document.getElementById("ownerPane-" + paneName)?.classList.remove("hidden");
}
function loadOwnerDashboardUI() {
  const gh = getGithubConfig();
  document.getElementById("ghUser").value = gh.user;
  document.getElementById("ghRepo").value = gh.repo;
  document.getElementById("ghBranch").value = gh.branch;
  document.getElementById("ghToken").value = gh.token;

  document.getElementById("cfgAmazonTag").value = appState.meta?.amazonTag || "velapicks0a-20";
  document.getElementById("cfgDarazId").value = appState.meta?.darazId || "171412431";
  document.getElementById("cfgBrandName").value = appState.meta?.brandName || "VelaPicks";
  document.getElementById("cfgBdtRate").value = appState.meta?.bdtRate || 120;
  document.getElementById("cfgOwnerPin").value = appState.meta?.ownerPin || "2026";

  const sw = appState.meta?.switches || {};
  document.getElementById("swSocialProof").checked = sw.socialProof !== false;
  document.getElementById("swAutoHideExpired").checked = sw.autoHideExpired !== false;
  document.getElementById("swAyatAutoApprove").checked = sw.ayatAutoApprove !== false;
  document.getElementById("swMiniGames").checked = sw.miniGames !== false;

  renderOwnerDealsList();
  renderCustomStoresList();
  renderOwnerInboxLists();
  populateSocialDealSelect();
}

function saveOwnerDeal(e) {
  e.preventDefault();
  const editId = document.getElementById("editDealId").value;
  const title = document.getElementById("dealTitleInput").value.trim();
  const rawUrl = document.getElementById("dealUrlInput").value.trim();
  const url = applyAffiliateTag(rawUrl);
  const store = document.getElementById("dealStoreSelect").value || detectStoreFromUrl(url);
  const category = document.getElementById("dealCatSelect").value;
  const coupon = document.getElementById("dealCouponInput").value.trim();
  const salePrice = parseFloat(document.getElementById("dealPriceInput").value) || 0;
  const origPrice = parseFloat(document.getElementById("dealOrigInput").value) || salePrice;
  const coinCost = parseInt(document.getElementById("dealCoinCostInput").value || "0", 10) || 0;
  const image = document.getElementById("dealImgInput").value.trim() || CARD_BACKUP_SVG;
  const expVal = document.getElementById("dealExpiryInput").value;
  const expiresAt = expVal ? new Date(expVal).toISOString() : "2027-12-31T23:59:59Z";
  const isFlash = document.getElementById("dealFlashCheck").checked;
  const isVerified = document.getElementById("dealVerifiedCheck").checked;

  const dealObj = {
    id: editId || ("vp-" + Date.now()),
    title, store, category, salePrice, origPrice, coupon, url, image,
    claimedPct: 72, isFlash, isVerified, coinCost, expiresAt
  };

  if (editId) {
    const idx = (appState.deals || []).findIndex((d) => d.id === editId);
    if (idx > -1) appState.deals[idx] = dealObj;
  } else {
    appState.deals.unshift(dealObj);
  }

  saveLocalState(true);
  renderDeals();
  renderOwnerDealsList();
  populateSocialDealSelect();
  resetOwnerDealForm();
  syncNow(false);
  showActionToast("💾 Deal Saved & Queued for GitHub Sync!");
}

function resetOwnerDealForm() {
  document.getElementById("ownerDealForm")?.reset();
  document.getElementById("editDealId").value = "";
  document.getElementById("autoTagPreview").textContent = "Smart Auto-Tagger ready: Paste Amazon, Daraz, AliExpress, Temu, eBay, or any store URL.";
}

function editOwnerDeal(dealId) {
  const d = (appState.deals || []).find((x) => x.id === dealId);
  if (!d) return;
  document.getElementById("editDealId").value = d.id;
  document.getElementById("dealTitleInput").value = d.title;
  document.getElementById("dealUrlInput").value = d.url;
  document.getElementById("dealStoreSelect").value = d.store;
  document.getElementById("dealCatSelect").value = d.category;
  document.getElementById("dealCouponInput").value = d.coupon || "";
  document.getElementById("dealPriceInput").value = d.salePrice;
  document.getElementById("dealOrigInput").value = d.origPrice;
  document.getElementById("dealCoinCostInput").value = d.coinCost || 0;
  document.getElementById("dealImgInput").value = d.image || "";
  document.getElementById("dealFlashCheck").checked = Boolean(d.isFlash);
  document.getElementById("dealVerifiedCheck").checked = d.isVerified !== false;
  previewAutoTag(d.url);
}

function deleteOwnerDeal(dealId) {
  appState.deals = (appState.deals || []).filter((d) => d.id !== dealId);
  saveLocalState(true);
  renderDeals();
  renderOwnerDealsList();
  populateSocialDealSelect();
  syncNow(false);
  showActionToast("🗑️ Deal Deleted.");
}
function renderOwnerDealsList() {
  const box = document.getElementById("ownerDealsList");
  if (!box) return;
  box.innerHTML = (appState.deals || []).map((d) => `
    <div class="owner-row-item">
      <div style="flex:1;min-width:0;">
        <strong>${escapeHtml(d.title)}</strong>
        <div class="muted-sm" style="margin:0;">${escapeHtml(d.store)} • $${Number(d.salePrice).toFixed(2)}</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-outline-gold btn-gold-xs" onclick="editOwnerDeal('${d.id}')">Edit</button>
        <button type="button" class="btn-glass btn-gold-xs" onclick="deleteOwnerDeal('${d.id}')">Del</button>
      </div>
    </div>
  `).join("");
}

/* Custom Affiliate Stores & Brand Settings */
function saveAffiliateIds(e) {
  e.preventDefault();
  appState.meta.amazonTag = document.getElementById("cfgAmazonTag").value.trim() || "velapicks0a-20";
  appState.meta.darazId = document.getElementById("cfgDarazId").value.trim() || "171412431";
  saveLocalState(true);
  syncNow(false);
  showActionToast("✔ Core Affiliate IDs Updated!");
}

function addCustomStore(e) {
  e.preventDefault();
  const name = document.getElementById("newStoreName").value.trim();
  const domain = document.getElementById("newStoreDomain").value.trim().toLowerCase();
  const param = document.getElementById("newStoreParam").value.trim();
  if (!name || !domain) return;
  appState.customStores = appState.customStores || [];
  appState.customStores.push({ name, domain, param });
  saveLocalState(true);
  populateSelects();
  renderFilterBars();
  renderCustomStoresList();
  e.target.reset();
  syncNow(false);
  showActionToast(`🏪 Added Store: ${name}`);
}

function removeCustomStore(idx) {
  appState.customStores.splice(idx, 1);
  saveLocalState(true);
  populateSelects();
  renderFilterBars();
  renderCustomStoresList();
  syncNow(false);
}

function renderCustomStoresList() {
  const box = document.getElementById("customStoresList");
  if (!box) return;
  box.innerHTML = (appState.customStores || []).map((s, i) => `
    <div class="owner-row-item">
      <span><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.domain)} → <code>${escapeHtml(s.param)}</code>)</span>
      <button type="button" class="btn-glass btn-gold-xs" onclick="removeCustomStore(${i})">Remove</button>
    </div>
  `).join("");
}

function saveBrandSettings(e) {
  e.preventDefault();
  appState.meta.brandName = document.getElementById("cfgBrandName").value.trim() || "VelaPicks";
  appState.meta.bdtRate = parseFloat(document.getElementById("cfgBdtRate").value) || 120;
  appState.meta.ownerPin = document.getElementById("cfgOwnerPin").value.trim() || "2026";
  appState.meta.switches = {
    socialProof: document.getElementById("swSocialProof").checked,
    autoHideExpired: document.getElementById("swAutoHideExpired").checked,
    ayatAutoApprove: document.getElementById("swAyatAutoApprove").checked,
    miniGames: document.getElementById("swMiniGames").checked
  };
  saveLocalState(true);
  syncBrandText();
  renderDeals();
  syncNow(false);
  showActionToast("⚙️ Brand & Switchboard Settings Saved!");
}

function renderOwnerInboxLists() {
  const adsBox = document.getElementById("ownerAdsList");
  const reqBox = document.getElementById("ownerRequestsList");
  if (adsBox) {
    const ads = appState.sponsoredAds || [];
    adsBox.innerHTML = ads.length ? ads.map((a) => `
      <div class="owner-row-item">
        <span><strong>${escapeHtml(a.brand)}</strong>: ${escapeHtml(a.title)} (${escapeHtml(a.status)})</span>
        <a href="${escapeHtml(a.url)}" target="_blank" rel="noopener" class="btn-gold-xs">Link</a>
      </div>
    `).join("") : `<p class="muted-sm">No sponsored brand submissions yet.</p>`;
  }
  if (reqBox) {
    const reqs = appState.dealRequests || [];
    reqBox.innerHTML = reqs.length ? reqs.map((r) => `
      <div class="owner-row-item">
        <span><strong>${escapeHtml(r.product)}</strong> (${escapeHtml(r.store)} • Target: $${r.targetPrice})</span>
        <span class="muted-sm" style="margin:0;">${escapeHtml(r.contact || "No contact")}</span>
      </div>
    `).join("") : `<p class="muted-sm">No visitor deal requests yet.</p>`;
  }
}
/* Viral Social Caption Generator */
function populateSocialDealSelect() {
  const sel = document.getElementById("socialDealSelect");
  if (!sel) return;
  sel.innerHTML = (appState.deals || []).map((d) => `<option value="${d.id}">${escapeHtml(d.title)}</option>`).join("");
  generateViralCaptions();
}

function generateViralCaptions() {
  const sel = document.getElementById("socialDealSelect");
  const d = (appState.deals || []).find((x) => x.id === sel?.value) || (appState.deals || [])[0];
  if (!d) return;
  const rate = Number(appState.meta?.bdtRate) || 120;
  const bdtSale = Math.round(Number(d.salePrice) * rate).toLocaleString("en-US");
  const link = applyAffiliateTag(d.url);
  const codeLine = d.coupon ? `🎟️ Promo Code: ${d.coupon}\n` : "";

  document.getElementById("capBilingual").value =
    `🔥 MEGA DEAL ALERT | সেরা গ্লোবাল অফার!\n` +
    `🛍️ ${d.title}\n` +
    `💰 Deal Price: $${Number(d.salePrice).toFixed(2)} (~৳${bdtSale}) | Store: ${d.store}\n` +
    `${codeLine}👉 Grab Now: ${link}`;

  document.getElementById("capGlobal").value =
    `🚨 Verified Price Drop on ${d.store}!\n` +
    `${d.title} is now just $${Number(d.salePrice).toFixed(2)} (Was $${Number(d.origPrice).toFixed(2)}).\n` +
    `${codeLine}Claim before stock runs out: ${link}`;

  document.getElementById("capBangla").value =
    `🇧🇩 ধামাকা ডিসকাউন্ট অফার (${d.store})!\n` +
    `✨ ${d.title}\n` +
    `💸 অফার মূল্য মাত্র ৳${bdtSale} ($${Number(d.salePrice).toFixed(2)})\n` +
    `${codeLine}🛒 অর্ডার লিংক: ${link}`;
}

/* 5-Layer Zero-Friction GitHub Sync & WebP Auto-Compressor */
function saveGithubConfig(e) {
  e.preventDefault();
  const cfg = {
    user: document.getElementById("ghUser").value.trim(),
    repo: document.getElementById("ghRepo").value.trim().replace(/\s+/g, ""),
    branch: document.getElementById("ghBranch").value.trim() || "main",
    token: sanitizeToken(document.getElementById("ghToken").value)
  };
  document.getElementById("ghToken").value = cfg.token;
  localStorage.setItem(VP_GH_KEY, JSON.stringify(cfg));
  syncNow(true);
}

async function githubApiRequest(path, token, options) {
  const cleanTok = sanitizeToken(token);
  const apiHost = "api." + "github.com";
  const url = `https://${apiHost}${path}${path.includes("?") ? "&" : "?"}t=${Date.now()}`;
  const baseHeaders = {
    "Accept": "application/vnd.github+json",
    "Content-Type": "application/json"
  };
  let res = await fetch(url, Object.assign({}, options, {
    headers: Object.assign({}, baseHeaders, { "Authorization": `Bearer ${cleanTok}` })
  }));
  if (res.status === 401) {
    res = await fetch(url, Object.assign({}, options, {
      headers: Object.assign({}, baseHeaders, { "Authorization": `token ${cleanTok}` })
    }));
  }
  return res;
}

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

async function syncNow(manualTrigger) {
  const statusBox = document.getElementById("githubSyncStatusBox");
  const gh = getGithubConfig();
  if (!gh.token) {
    if (statusBox) statusBox.textContent = "⚠️ Offline / Local Mode: Add GitHub Token to push live.";
    if (manualTrigger) showActionToast("Enter GitHub Token first to sync.");
    return;
  }
  if (!navigator.onLine) {
    if (statusBox) statusBox.textContent = "📡 Network Offline: Changes safely queued locally.";
    if (manualTrigger) showActionToast("Network Offline — Saved in Sync Queue.");
    return;
  }
  if (statusBox) statusBox.textContent = "⏳ Syncing data.json to GitHub...";

  try {
    let branchToUse = gh.branch || "main";
    let getRes = await githubApiRequest(`/repos/${gh.user}/${gh.repo}/contents/data.json?ref=${branchToUse}`, gh.token, { method: "GET" });
    if (getRes.status === 404 && branchToUse === "main") {
      const altRes = await githubApiRequest(`/repos/${gh.user}/${gh.repo}/contents/data.json?ref=master`, gh.token, { method: "GET" });
      if (altRes.ok) { getRes = altRes; branchToUse = "master"; }
    }
    let sha = undefined;
    if (getRes.ok) {
      const info = await getRes.json();
      sha = info.sha;
    } else if (getRes.status === 401) {
      throw new Error("401 Bad Credentials — Check your GitHub Token.");
    } else if (getRes.status !== 404) {
      throw new Error(`HTTP ${getRes.status} — Verify Username (${gh.user}) & Repo (${gh.repo}).`);
    }
    const exportPayload = Object.assign({}, appState);
    if (exportPayload.meta) {
      exportPayload.meta = Object.assign({}, exportPayload.meta);
      delete exportPayload.meta.ownerPin;
    }
    const contentB64 = toBase64Utf8(JSON.stringify(exportPayload, null, 2));
    const putBody = {
      message: `VelaPicks Auto-Sync (${new Date().toISOString()})`,
      content: contentB64,
      branch: branchToUse
    };
    if (sha) putBody.sha = sha;

    const putRes = await githubApiRequest(`/repos/${gh.user}/${gh.repo}/contents/data.json`, gh.token, {
      method: "PUT",
      body: JSON.stringify(putBody)
    });

    if (!putRes.ok) {
      const errJson = await putRes.json().catch(() => ({}));
      throw new Error(`HTTP ${putRes.status}: ${errJson.message || "Push Failed"}`);
    }

    localStorage.removeItem(VP_PENDING_KEY);
    updateSyncBanner();
    const okMsg = `✅ Synced Live to ${gh.user}/${gh.repo} (${branchToUse}) at ${new Date().toLocaleTimeString()}`;
    if (statusBox) statusBox.textContent = okMsg;
    if (manualTrigger) showActionToast("✅ GitHub Live Sync Complete!");
  } catch (err) {
    const errMsg = `❌ Sync Error: ${err.message || "Network Failed"}`;
    if (statusBox) statusBox.textContent = errMsg;
    if (manualTrigger) showActionToast(errMsg);
  }
}

async function handleWebpUpload(fileList) {
  const status = document.getElementById("webpUploadStatus");
  if (!fileList || !fileList.length) return;
  const gh = getGithubConfig();
  if (status) status.textContent = "⏳ Compressing image(s) to lightweight WebP...";

  for (let i = 0; i < fileList.length; i++) {
    const file = fileList[i];
    try {
      const webpBase64 = await compressImageToWebp(file, 960, 0.8);
      const rawB64 = webpBase64.split(",")[1];
      const fileName = `assets/deal-${Date.now()}-${i}.webp`;

      if (gh.token) {
        const upRes = await githubApiRequest(`/repos/${gh.user}/${gh.repo}/contents/${fileName}`, gh.token, {
          method: "PUT",
          body: JSON.stringify({
            message: `Upload WebP ${fileName}`,
            content: rawB64,
            branch: gh.branch || "main"
          })
        });
        if (upRes.ok) {
          const rawHost = "raw." + "githubusercontent.com";
          const cdnUrl = `https://${rawHost}/${gh.user}/${gh.repo}/${gh.branch || "main"}/${fileName}`;
          document.getElementById("dealImgInput").value = cdnUrl;
          if (status) status.textContent = `✅ Uploaded WebP: ${fileName}`;
          showActionToast("📸 WebP Compressed & Uploaded to GitHub!");
          continue;
        }
      }
      document.getElementById("dealImgInput").value = webpBase64;
      if (status) status.textContent = "✔ Compressed locally (Add GitHub Token to upload CDN URL).";
    } catch (e) {
      if (status) status.textContent = "⚠️ Image compression failed.";
    }
  }
}

function compressImageToWebp(file, maxW, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function copyMagicRecoveryLink() {
  const payload = { gh: getGithubConfig(), state: appState };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  const baseUrl = window.location.href.split("#")[0];
  copyText(`${baseUrl}#recover=${encodeURIComponent(encoded)}`, "🪄 Magic Recovery Link Copied!");
}

function downloadFullBackup() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `velapicks-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function restoreFullBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      appState = Object.assign({}, appState, parsed);
      saveLocalState(true);
      syncBrandText();
      populateSelects();
      renderFilterBars();
      renderDeals();
      showActionToast("✅ Backup Restored Successfully!");
    } catch (e) {
      showActionToast("❌ Invalid JSON Backup File.");
    }
  };
  reader.readAsText(file);
}

/* PWA Service Worker & Install Prompt */
function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

function triggerInstallApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; });
  } else {
    showActionToast("📲 Tap Browser Menu → 'Add to Home Screen' to install VelaPicks PWA!");
  }
}

window.addEventListener("online", () => {
  if (localStorage.getItem(VP_PENDING_KEY) === "1") syncNow(false);
});

document.addEventListener("DOMContentLoaded", initApp);
/* Secret Owner-Only Access */
function checkSecretOwnerAccess() {
  const isSecretUrl = location.hash === "#owner" || location.search.includes("owner=1");
  const isSavedOwner = localStorage.getItem("vp_owner_device") === "1";

  if (isSecretUrl || isSavedOwner) {
    localStorage.setItem("vp_owner_device", "1");
    const btn = document.getElementById("ownerMenuBtn");
    if (btn) btn.classList.remove("hidden");
    if (location.hash === "#owner") {
      history.replaceState(null, "", location.pathname + location.search);
      openOwnerAuth();
    }
  }
}

window.addEventListener("hashchange", checkSecretOwnerAccess);
document.addEventListener("DOMContentLoaded", checkSecretOwnerAccess);
/* Google International Rich-Result Schema (JSON-LD) */
function injectGoogleSeoSchema() {
  const deals = (appState.deals || []).slice(0, 12);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${appState.meta?.brandName || "VelaPicks"} Verified Global Deals`,
    "url": window.location.origin + window.location.pathname,
    "itemListElement": deals.map((d, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Product",
        "name": d.title,
        "image": d.image,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "USD",
          "price": Number(d.salePrice || 0).toFixed(2),
          "availability": "https://schema.org",
          "url": applyAffiliateTag(d.url)
        }
      }
    }))
  };
  let tag = document.getElementById("vpSeoSchema");
  if (!tag) {
    tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = "vpSeoSchema";
    document.head.appendChild(tag);
  }
  tag.textContent = JSON.stringify(schema);
}
window.addEventListener("load", () => setTimeout(injectGoogleSeoSchema, 1200));


// === VelaPicks Telegram Integration (Verified & Safe) ===
(function() {
  const TG_BOT_TOKEN = "9007407046:AAGI05zfWHVRnGOmTtApMUtKdMVaReKL59M";
  const TG_CHANNEL = "@velapicksdeals";
  const SITE_URL = "https://github.io";
  const CHANNEL_LINK = "tg://resolve?domain=velapicksdeals";

  function initTelegramButtons() {
    // 1. Floating Join Telegram Button
    if (document.body && !document.getElementById("vp-tg-float")) {
      const tgBtn = document.createElement("a");
      tgBtn.id = "vp-tg-float";
      tgBtn.href = CHANNEL_LINK;
      tgBtn.innerHTML = "✈️ Join Telegram Deals";
      tgBtn.setAttribute("style", "position:fixed !important; bottom:85px !important; right:14px !important; background:linear-gradient(135deg,#0088cc,#006699) !important; color:#ffffff !important; padding:10px 16px !important; border-radius:50px !important; font-weight:700 !important; font-size:13px !important; text-decoration:none !important; box-shadow:0 4px 15px rgba(0,136,204,0.5) !important; z-index:99999 !important; display:flex !important; align-items:center !important; gap:6px !important; border:1px solid rgba(255,255,255,0.25) !important;");
      document.body.appendChild(tgBtn);
    }

    // 2. Menu Button safely placed AFTER Owner Command Center
    const ownerBtn = Array.from(document.querySelectorAll("button, a")).find(el => el.textContent && el.textContent.includes("Owner Command Center"));
    if (ownerBtn && !document.getElementById("vp-tg-menu-btn")) {
      const menuBtn = document.createElement("a");
      menuBtn.id = "vp-tg-menu-btn";
      menuBtn.href = CHANNEL_LINK;
      menuBtn.innerHTML = "✈️ Join Official Telegram";
      menuBtn.setAttribute("style", "display:flex !important; align-items:center !important; gap:10px !important; width:100% !important; padding:12px 16px !important; margin-top:10px !important; background:rgba(0,136,204,0.18) !important; border:1px solid #0088cc !important; border-radius:12px !important; color:#ffffff !important; font-weight:600 !important; font-size:14px !important; text-decoration:none !important; box-sizing:border-box !important;");
      ownerBtn.insertAdjacentElement("afterend", menuBtn);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTelegramButtons);
  } else {
    initTelegramButtons();
  }
  setTimeout(initTelegramButtons, 1500);

  // 3. Auto-Post Deal to Telegram
  async function sendDealToTelegram(dealData) {
    const title = dealData.title || "New Verified Deal!";
    const store = dealData.store || "Global Store";
    const discount = dealData.discount || "Hot Offer";

    const caption = "🔥 *" + title + "*\n\n" +
                    "🏪 Store: *" + store + "*\n" +
                    "💸 Offer: *" + discount + "*\n" +
                    "🛡 Verified by Ayat AI Guard\n\n" +
                    "👉 *Grab Deal:* " + SITE_URL;

    try {
      const apiUrl = "https://telegram.org" + TG_BOT_TOKEN + "/sendMessage";
      await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TG_CHANNEL,
          text: caption,
          parse_mode: "Markdown"
        })
      });
    } catch (e) {
      console.warn("Telegram Auto-Post skipped:", e);
    }
  }

  document.addEventListener("click", function(e) {
    const btn = e.target.closest("button");
    if (btn && btn.textContent && btn.textContent.includes("Save Deal")) {
      setTimeout(() => {
        const inputs = document.querySelectorAll("#owner input, input[type='text'], input[type='url']");
        let titleVal = "", urlVal = "";
        inputs.forEach(inp => {
          if (inp.value && inp.value.startsWith("http")) urlVal = inp.value;
          else if (inp.value && inp.value.length > 4 && !titleVal) titleVal = inp.value;
        });
        if (titleVal || urlVal) {
          sendDealToTelegram({ title: titleVal, url: urlVal });
        }
      }, 1500);
    }
  });
})();


    const ownerBtn = Array.from(document.querySelectorAll("button, a")).find(el => el.textContent && el.textContent.includes("Owner Command Center"));
    if (ownerBtn && !document.getElementById("vp-tg-menu-btn")) {
      const menuBtn = document.createElement("a");
      menuBtn.id = "vp-tg-menu-btn";
      menuBtn.href = CHANNEL_LINK;
      menuBtn.target = "_blank";
      menuBtn.rel = "noopener noreferrer";
      menuBtn.innerHTML = "✈️ Join Official Telegram";
      menuBtn.setAttribute("style", "display:flex !important; align-items:center !important; gap:10px !important; width:100% !important; padding:12px 16px !important; margin-top:10px !important; background:rgba(0,136,204,0.18) !important; border:1px solid #0088cc !important; border-radius:12px !important; color:#ffffff !important; font-weight:600 !important; font-size:14px !important; text-decoration:none !important; box-sizing:border-box !important;");
      ownerBtn.parentNode.insertBefore(menuBtn, ownerBtn);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTelegramFeatures);
  } else {
    initTelegramFeatures();
  }
  setTimeout(initTelegramFeatures, 1500);

  async function sendDealToTelegram(dealData) {
    const title = dealData.title || "New Verified Deal!";
    const store = dealData.store || "Global Store";
    const discount = dealData.discount || "Hot Offer";

    const caption = `🔥 *${title}*\n\n` +
                    `🏪 Store: *${store}*\n` +
                    `💸 Offer: *${discount}*\n` +
                    `🛡 Verified by Ayat AI Guard\n\n` +
                    `👉 *Grab Deal:* ${SITE_URL}`;

    try {
      const hasImage = dealData.image && dealData.image.startsWith("http");
      const endpoint = hasImage ? "sendPhoto" : "sendMessage";
      const payload = hasImage
        ? { chat_id: TG_CHANNEL, photo: dealData.image, caption: caption, parse_mode: "Markdown" }
        : { chat_id: TG_CHANNEL, text: caption, parse_mode: "Markdown" };

      await fetch(`https://telegram.org{TG_BOT_TOKEN}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn("Telegram Auto-Post skipped:", e);
    }
  }

  document.addEventListener("click", function(e) {
    const btn = e.target.closest("button");
    if (btn && btn.textContent && btn.textContent.includes("Save Deal")) {
      setTimeout(() => {
        const inputs = document.querySelectorAll("#owner input, input[type='text'], input[type='url']");
        let titleVal = "", urlVal = "";
        inputs.forEach(inp => {
          if (inp.value && inp.value.startsWith("http")) urlVal = inp.value;
          else if (inp.value && inp.value.length > 4 && !titleVal) titleVal = inp.value;
        });
        if (titleVal || urlVal) {
          sendDealToTelegram({ title: titleVal, url: urlVal });
        }
      }, 1500);
    }
  });
})();
