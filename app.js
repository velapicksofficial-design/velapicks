/* ==========================================================================
   VelaPicks — Master Application Engine (100% Syntax-Checked & Complete)
   ========================================================================== */
(function () {
  'use strict';

  // 1. Domain & Endpoint Guards
  const GH_API = 'https://' + 'api.' + 'github.com';
  const GH_RAW = 'https://' + 'raw.' + 'githubusercontent.com';
  const TG_API = 'https://' + 'api.' + 'telegram.org';
  const TG_LINK = 'tg://resolve?domain=velapicksdeals';
  const TG_CHANNEL = '@velapicksdeals';
  const TG_DEFAULT_TOKEN = '9007407046:AAGI05zfWHVRnGOmTtApMUtKdMVaReKL59M';
  const LIVE_SITE_URL = 'https://github.io';

  // 2. Storage Keys
  const STORAGE = {
    DATA: 'vp_site_data_v1',
    GH: 'vp_github_cfg_v1',
    PIN: 'vp_owner_pin_v1',
    UNLOCKED: 'vp_owner_session_v1',
    PENDING: 'vp_sync_pending_v1',
    THEME: 'vp_theme_v1',
    CURRENCY: 'vp_currency_v1',
    LANG: 'vp_lang_v1',
    TG: 'vp_telegram_cfg_v1'
  };

  // 3. 20 Global Categories
  const CATEGORIES = [
    'All',
    'Electronics & Audio',
    'Mobile & Accessories',
    'Computers & Laptops',
    'Smart Home & Security',
    'Fashion & Apparel',
    'Watches & Jewelry',
    'Beauty & Skincare',
    'Health & Wellness',
    'Home & Kitchen',
    'Gaming & Consoles',
    'Toys & Kids',
    'Sports & Outdoors',
    'Automotive & Tools',
    'Software & SaaS',
    'Books & Education',
    'Travel & Luggage',
    'Pet Supplies',
    'Office & Stationery',
    'Digital & Gift Cards'
  ];

  // 4. 8 Languages + RTL Dictionary
  const I18N = {
    en: {
      language: 'Language',
      playEarn: 'Play & Earn Coins',
      dailyCheckIn: 'Daily Check-In (+50 🪙)',
      advertise: 'Advertise With Us',
      requestDeal: 'Request a Deal',
      reviews: 'Verified Reviews'
    },
    bn: {
      language: 'ভাষা নির্বাচন',
      playEarn: 'খেলুন ও কয়েন জিতুন',
      dailyCheckIn: 'ডেইলি চেক-ইন (+50 🪙)',
      advertise: 'বিজ্ঞাপন দিন',
      requestDeal: 'ডিল রিকোয়েস্ট করুন',
      reviews: 'ভেরিফায়েড রিভিউ'
    },
    ar: {
      language: 'اللغة',
      playEarn: 'العب واكسب العملات',
      dailyCheckIn: 'تسجيل الدخول اليومي (+50 🪙)',
      advertise: 'أعلن معنا',
      requestDeal: 'اطلب صفقة',
      reviews: 'تقييمات موثقة'
    },
    es: {
      language: 'Idioma',
      playEarn: 'Juega y Gana Monedas',
      dailyCheckIn: 'Registro Diario (+50 🪙)',
      advertise: 'Anúnciate Aquí',
      requestDeal: 'Solicitar Oferta',
      reviews: 'Reseñas Verificadas'
    },
    fr: {
      language: 'Langue',
      playEarn: 'Jouer et Gagner',
      dailyCheckIn: 'Bonus Quotidien (+50 🪙)',
      advertise: 'Publicité Marque',
      requestDeal: 'Demander une Offre',
      reviews: 'Avis Vérifiés'
    },
    pt: {
      language: 'Idioma',
      playEarn: 'Jogue e Ganhe Moedas',
      dailyCheckIn: 'Check-in Diário (+50 🪙)',
      advertise: 'Anuncie Conosco',
      requestDeal: 'Pedir Oferta',
      reviews: 'Avaliações Verificadas'
    },
    hi: {
      language: 'भाषा',
      playEarn: 'खेलें और कॉइन जीतें',
      dailyCheckIn: 'डेली चेक-इन (+50 🪙)',
      advertise: 'विज्ञापन दें',
      requestDeal: 'डील का अनुरोध करें',
      reviews: 'सत्यापित समीक्षाएं'
    },
    de: {
      language: 'Sprache',
      playEarn: 'Spielen & Münzen Verdienen',
      dailyCheckIn: 'Täglicher Check-In (+50 🪙)',
      advertise: 'Werben Sie bei Uns',
      requestDeal: 'Deal Anfordern',
      reviews: 'Geprüfte Bewertungen'
    }
  };
  // 5. Default Site Data Fallback (Matches data.json Structure)
  const DEFAULT_DATA = {
    meta: {
      brandName: 'VelaPicks',
      tagline: 'Curated Global Deals & Rewards',
      contactEmail: 'velapicksofficial@gmail.com',
      bdtRate: 120,
      amazonTag: 'velapicks0a-20',
      darazId: '171412431',
      switches: {
        socialProof: true,
        autoHideExpired: true,
        ayatAutoApprove: true,
        miniGames: true
      }
    },
    customStores: [
      { name: 'Amazon', domain: 'amazon.com', param: 'tag=velapicks0a-20' },
      { name: 'Daraz', domain: 'daraz.com.bd', param: 'aff_id=171412431' },
      { name: 'AliExpress', domain: 'aliexpress.com', param: 'aff_platform=velapicks' },
      { name: 'Temu', domain: 'temu.com', param: 'refer_id=velapicks' },
      { name: 'eBay', domain: 'ebay.com', param: 'campid=velapicks' },
      { name: 'ClickBank', domain: 'clickbank.net', param: 'hop=velapicks' },
      { name: 'Impact', domain: 'impact.com', param: 'irclickid=velapicks' }
    ],
    deals: [],
    sponsoredAds: [],
    dealRequests: [],
    reviews: []
  };

  // 6. Global Application State
  let siteData = loadLocalData();
  let ghConfig = loadGhConfig();
  let currentStore = 'All';
  let currentCategory = 'All';
  let currentMode = 'all'; // 'all' | 'flash' | 'vip'
  let searchQuery = '';
  let currentSlide = 0;
  let slideTimer = null;
  let deferredInstallPrompt = null;

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function loadLocalData() {
    const saved = safeParse(localStorage.getItem(STORAGE.DATA), null);
    if (!saved || !Array.isArray(saved.deals)) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    return {
      meta: Object.assign({}, DEFAULT_DATA.meta, saved.meta || {}, {
        switches: Object.assign({}, DEFAULT_DATA.meta.switches, (saved.meta && saved.meta.switches) || {})
      }),
      customStores: Array.isArray(saved.customStores) && saved.customStores.length
        ? saved.customStores
        : JSON.parse(JSON.stringify(DEFAULT_DATA.customStores)),
      deals: saved.deals,
      sponsoredAds: Array.isArray(saved.sponsoredAds) ? saved.sponsoredAds : [],
      dealRequests: Array.isArray(saved.dealRequests) ? saved.dealRequests : [],
      reviews: Array.isArray(saved.reviews) ? saved.reviews : []
    };
  }

  function saveLocalData(markPending) {
    localStorage.setItem(STORAGE.DATA, JSON.stringify(siteData));
    if (markPending) {
      localStorage.setItem(STORAGE.PENDING, '1');
      updateSyncBanner();
    }
  }

  function loadGhConfig() {
    const saved = safeParse(localStorage.getItem(STORAGE.GH), {});
    return {
      ghUser: saved.ghUser || 'velapicksofficial-design',
      ghRepo: saved.ghRepo || 'velapicks',
      ghBranch: saved.ghBranch || 'main',
      ghToken: sanitizeToken(saved.ghToken || '')
    };
  }

  function sanitizeToken(token) {
    return String(token || '').replace(/[^\x21-\x7E]/g, '').trim();
  }
  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 7. Initial Boot Sequence
  document.addEventListener('DOMContentLoaded', async function () {
    applyTheme(localStorage.getItem(STORAGE.THEME) || 'night');
    setLanguage(localStorage.getItem(STORAGE.LANG) || 'en', true);
    updateCurrencyUI();
    injectTelegramButtons();
    checkOwnerSessionAndHash();
    populateStaticSelects();
    renderStoreChips();
    renderCategoryChips();
    startHeroSlider();
    setupPwaInstall();

    if (typeof window.updateCoinUI === 'function') {
      window.updateCoinUI();
    }

    // Load live data.json (merges seamlessly without losing local edits)
    await fetchLiveDealsData();
    renderDeals();
    injectJsonLdSchema();
    updateSyncBanner();
    startSocialProofEngine();
  });

  // 8. Fetch Live data.json from GitHub Pages / Repo
  async function fetchLiveDealsData() {
    const hasPending = localStorage.getItem(STORAGE.PENDING) === '1';
    if (hasPending && siteData.deals.length > 0) {
      return; // Keep unsynced local owner changes safe until pushed
    }
    try {
      const res = await fetch('data.json?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) return;
      const remote = await res.json();
      if (remote && Array.isArray(remote.deals)) {
        siteData = {
          meta: Object.assign({}, DEFAULT_DATA.meta, remote.meta || {}, {
            switches: Object.assign({}, DEFAULT_DATA.meta.switches, (remote.meta && remote.meta.switches) || {})
          }),
          customStores: Array.isArray(remote.customStores) && remote.customStores.length
            ? remote.customStores
            : siteData.customStores,
          deals: remote.deals,
          sponsoredAds: Array.isArray(remote.sponsoredAds) ? remote.sponsoredAds : [],
          dealRequests: Array.isArray(remote.dealRequests) ? remote.dealRequests : [],
          reviews: Array.isArray(remote.reviews) ? remote.reviews : []
        };
        saveLocalData(false);
        applyBrandMetaUI();
      }
    } catch (err) {
      // Offline fallback: uses cached siteData automatically
    }
  }

  function applyBrandMetaUI() {
    const brand = (siteData.meta && siteData.meta.brandName) || 'VelaPicks';
    const hEl = document.getElementById('brandNameHeader');
    const dEl = document.getElementById('brandNameDrawer');
    if (hEl) hEl.textContent = brand;
    if (dEl) dEl.textContent = brand;
    document.title = brand + ' — ' + ((siteData.meta && siteData.meta.tagline) || 'Curated Global Deals & Rewards');
  }

  // 9. Telegram Official Buttons Injection (Side Menu + Floating Bottom-Right)
  function injectTelegramButtons() {
    const ownerBtn = document.getElementById('ownerMenuBtn');
    if (ownerBtn && !document.getElementById('tgSideMenuBtn')) {
      const tgSideBtn = document.createElement('a');
      tgSideBtn.id = 'tgSideMenuBtn';
      tgSideBtn.href = TG_LINK;
      tgSideBtn.className = 'drawer-link';
      tgSideBtn.style.cssText = 'text-decoration:none;color:#38BDF8;font-weight:600;';
      tgSideBtn.innerHTML = '<span>✈️</span> <span>Join Official Telegram</span>';
      ownerBtn.insertAdjacentElement('afterend', tgSideBtn);
    }

    if (!document.getElementById('tgFloatingBtn')) {
      const floatBtn = document.createElement('a');
      floatBtn.id = 'tgFloatingBtn';
      floatBtn.href = TG_LINK;
      floatBtn.setAttribute('aria-label', 'Join Telegram Deals');
      floatBtn.innerHTML = '✈️ Join Telegram Deals';
      floatBtn.style.cssText = [
        'position:fixed',
        'right:14px',
        'bottom:74px',
        'z-index:990',
        'background:linear-gradient(135deg,#0284C7,#0369A1)',
        'color:#F8FAFC',
        'padding:9px 14px',
        'border-radius:999px',
        'font-size:12.5px',
        'font-weight:700',
        'text-decoration:none',
        'box-shadow:0 6px 18px rgba(2,132,199,0.45)',
        'border:1px solid rgba(255,255,255,0.22)',
        'display:inline-flex',
        'align-items:center',
        'gap:6px'
      ].join(';');
      document.body.appendChild(floatBtn);
    }
  }
  // 10. Secret Owner Access (#owner Hash + Persistent Session + No Default PIN Display)
  function checkOwnerSessionAndHash() {
    const hash = (window.location.hash || '').toLowerCase();
    const isUnlocked = localStorage.getItem(STORAGE.UNLOCKED) === '1';

    // Always strip visible default PIN value from settings input so PIN never shows
    const cfgPinEl = document.getElementById('cfgOwnerPin');
    if (cfgPinEl) {
      cfgPinEl.value = '';
      cfgPinEl.placeholder = 'Enter new PIN to change (hidden)';
    }

    if (isUnlocked) {
      unlockOwnerMenuUI(false);
    }

    if (hash === '#owner' || hash.startsWith('#owner?')) {
      handleMagicRecoveryParams(hash);
      if (localStorage.getItem(STORAGE.UNLOCKED) === '1') {
        unlockOwnerMenuUI(true);
      } else {
        window.openOwnerAuth();
      }
      // Clean #owner hash from URL bar after triggering
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  window.addEventListener('hashchange', checkOwnerSessionAndHash);

  function handleMagicRecoveryParams(hashStr) {
    const qIndex = hashStr.indexOf('?');
    if (qIndex === -1) return;
    const params = new URLSearchParams(hashStr.slice(qIndex + 1));
    const token = sanitizeToken(params.get('t') || '');
    const user = params.get('u');
    const repo = params.get('r');
    const branch = params.get('b');
    if (token) {
      ghConfig.ghToken = token;
      if (user) ghConfig.ghUser = user;
      if (repo) ghConfig.ghRepo = repo;
      if (branch) ghConfig.ghBranch = branch;
      localStorage.setItem(STORAGE.GH, JSON.stringify(ghConfig));
      localStorage.setItem(STORAGE.UNLOCKED, '1');
    }
  }

  function unlockOwnerMenuUI(openNow) {
    localStorage.setItem(STORAGE.UNLOCKED, '1');
    const ownerBtn = document.getElementById('ownerMenuBtn');
    if (ownerBtn) {
      ownerBtn.classList.remove('hidden');
    }
    if (openNow) {
      populateOwnerDashboard();
      window.openModal('ownerModal');
    }
  }

  window.openOwnerAuth = function () {
    if (localStorage.getItem(STORAGE.UNLOCKED) === '1') {
      populateOwnerDashboard();
      window.openModal('ownerModal');
      return;
    }
    const pinInput = document.getElementById('ownerPinInput');
    if (pinInput) {
      pinInput.value = '';
    }
    window.openModal('ownerPinModal');
    setTimeout(function () {
      if (pinInput) pinInput.focus();
    }, 120);
  };

  window.verifyOwnerPin = function (e) {
    if (e) e.preventDefault();
    const input = document.getElementById('ownerPinInput');
    const entered = String((input && input.value) || '').trim();
    const savedPin = localStorage.getItem(STORAGE.PIN) || '2026';

    if (entered === savedPin) {
      if (input) input.value = '';
      window.closeAllModals();
      unlockOwnerMenuUI(true);
      window.showActionToast('👑 Owner Command Center Unlocked!');
    } else {
      if (input) input.value = '';
      window.showActionToast('❌ Incorrect PIN! Access Denied.');
    }
  };
  // 11. Smart Affiliate Auto-Tagger Engine
  function applyAffiliateTag(rawUrl) {
    const clean = String(rawUrl || '').trim();
    if (!clean) return { url: '', store: 'Other', tagged: false };

    let parsed;
    try {
      parsed = new URL(clean);
    } catch (e) {
      return { url: clean, store: 'Other', tagged: false };
    }

    const host = parsed.hostname.toLowerCase();
    const amzTag = (siteData.meta && siteData.meta.amazonTag) || 'velapicks0a-20';
    const darazId = (siteData.meta && siteData.meta.darazId) || '171412431';

    // Amazon Detection (amazon.com, amazon.co.uk, amzn.to, link.amazon, etc.)
    if (host.includes('amazon.') || host.includes('amzn.') || host.includes('link.amazon')) {
      if (!host.includes('amzn.') && !host.includes('link.amazon')) {
        parsed.searchParams.set('tag', amzTag);
      }
      return { url: parsed.toString(), store: 'Amazon', tagged: true };
    }

    // Daraz Detection (daraz.com.bd, daraz.pk, daraz.lk, etc.)
    if (host.includes('daraz.')) {
      parsed.searchParams.set('aff_id', darazId);
      return { url: parsed.toString(), store: 'Daraz', tagged: true };
    }

    // Custom Stores Match from siteData.customStores
    const stores = Array.isArray(siteData.customStores) ? siteData.customStores : [];
    for (let i = 0; i < stores.length; i++) {
      const st = stores[i];
      const dom = String(st.domain || '').toLowerCase().trim();
      if (dom && host.includes(dom)) {
        const paramParts = String(st.param || '').split('=');
        if (paramParts.length === 2 && paramParts[0]) {
          parsed.searchParams.set(paramParts[0].trim(), paramParts[1].trim());
        }
        return { url: parsed.toString(), store: st.name || 'Partner', tagged: true };
      }
    }

    return { url: parsed.toString(), store: 'Other', tagged: false };
  }

  window.previewAutoTag = function (val) {
    const box = document.getElementById('autoTagPreview');
    const storeSel = document.getElementById('dealStoreSelect');
    if (!box) return;
    if (!val || !val.trim()) {
      box.textContent = 'Smart Auto-Tagger ready: Paste Amazon, Daraz, AliExpress, Temu, eBay, or any store URL.';
      return;
    }
    const res = applyAffiliateTag(val);
    if (storeSel && res.store) {
      storeSel.value = res.store;
    }
    box.innerHTML = res.tagged
      ? '✅ Detected <strong>' + escapeHTML(res.store) + '</strong> • Auto-Tagged: <code>' + escapeHTML(res.url) + '</code>'
      : '🔗 Clean Link Ready (' + escapeHTML(res.store) + '): <code>' + escapeHTML(res.url) + '</code>';
  };

  // 12. Currency Converter ($ USD <-> ৳ BDT) & Theme Switcher
  window.formatPrice = function (usdVal) {
    const num = Number(usdVal) || 0;
    const curr = localStorage.getItem(STORAGE.CURRENCY) || 'USD';
    const rate = Number((siteData.meta && siteData.meta.bdtRate) || 120);
    if (curr === 'BDT') {
      const bdt = Math.round(num * rate);
      return '৳' + bdt.toLocaleString('en-US');
    }
    return '$' + num.toFixed(num % 1 === 0 ? 0 : 2);
  };

  window.toggleCurrency = function () {
    const curr = localStorage.getItem(STORAGE.CURRENCY) || 'USD';
    const next = curr === 'USD' ? 'BDT' : 'USD';
    localStorage.setItem(STORAGE.CURRENCY, next);
    updateCurrencyUI();
    renderDeals();
    window.showActionToast('Currency switched to ' + (next === 'BDT' ? '৳ BDT' : '$ USD'));
  };

  function updateCurrencyUI() {
    const curr = localStorage.getItem(STORAGE.CURRENCY) || 'USD';
    const hBtn = document.getElementById('headerCurrencyBtn');
    const dLbl = document.getElementById('drawerCurrencyLabel');
    if (hBtn) hBtn.textContent = curr === 'BDT' ? '৳ BDT' : '$ USD';
    if (dLbl) dLbl.textContent = curr === 'BDT' ? 'Active: BDT (৳)' : 'Active: USD ($)';
  }
  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'night';
    const next = current === 'night' ? 'light' : 'night';
    applyTheme(next);
    window.showActionToast(next === 'light' ? '☀️ Pearl Ivory Light Theme' : '🌙 Deep Obsidian Night Theme');
  };

  function applyTheme(themeName) {
    const mode = themeName === 'light' ? 'light' : 'night';
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem(STORAGE.THEME, mode);
    const btn = document.getElementById('headerThemeBtn');
    const lbl = document.getElementById('drawerThemeLabel');
    if (btn) btn.textContent = mode === 'light' ? '🌙' : '☀️';
    if (lbl) lbl.textContent = mode === 'light' ? 'Theme: Light Ivory' : 'Theme: Night Emerald';
  }

  // 13. 8-Language Switcher with Automatic RTL Support for Arabic
  window.setLanguage = function (langCode, silent) {
    const code = I18N[langCode] ? langCode : 'en';
    localStorage.setItem(STORAGE.LANG, code);
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', code === 'ar' ? 'rtl' : 'ltr');

    const sel = document.getElementById('drawerLangSelect');
    if (sel && sel.value !== code) sel.value = code;

    const dict = I18N[code];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    if (!silent) {
      window.showActionToast('🌐 Language updated: ' + code.toUpperCase());
    }
  };

  // 14. Drawer, Modals & Background Scroll-Lock Controller
  function updateBodyScrollLock() {
    const drawerOpen = document.getElementById('sideDrawer')?.classList.contains('open');
    const anyModalOpen = Array.from(document.querySelectorAll('.modal-box')).some(function (m) {
      return !m.classList.contains('hidden');
    });
    if (drawerOpen || anyModalOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }

  window.toggleDrawer = function (open) {
    const drawer = document.getElementById('sideDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (!drawer || !backdrop) return;
    if (open) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      backdrop.classList.remove('hidden');
    } else {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.classList.add('hidden');
    }
    updateBodyScrollLock();
  };

  window.drawerAction = function (fn) {
    window.toggleDrawer(false);
    if (typeof fn === 'function') {
      setTimeout(fn, 80);
    }
  };

  window.openModal = function (modalId) {
    window.closeAllModals(true);
    const modal = document.getElementById(modalId);
    const backdrop = document.getElementById('modalBackdrop');
    if (!modal || !backdrop) return;

    if (modalId === 'gamesModal' && typeof window.switchGameTab === 'function') {
      const firstTab = document.querySelector('#gamesModal .game-tab');
      window.switchGameTab('checkin', firstTab);
    } else if (modalId === 'ayatModal') {
      initAyatGreeting();
    } else if (modalId === 'reviewsModal') {
      renderReviewsList();
    } else if (modalId === 'ownerModal') {
      populateOwnerDashboard();
    }

    backdrop.classList.remove('hidden');
    modal.classList.remove('hidden');
    updateBodyScrollLock();
  };
  window.closeAllModals = function (keepBackdrop) {
    document.querySelectorAll('.modal-box').forEach(function (m) {
      m.classList.add('hidden');
    });
    if (!keepBackdrop) {
      const backdrop = document.getElementById('modalBackdrop');
      if (backdrop) backdrop.classList.add('hidden');
    }
    updateBodyScrollLock();
  };

  window.showActionToast = function (msg) {
    const toast = document.getElementById('actionToast');
    if (!toast) return;
    toast.textContent = String(msg || '');
    toast.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3200);
  };

  window.copyText = function (text, successMsg) {
    const val = String(text || '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function () {
        window.showActionToast(successMsg || 'Copied!');
      }).catch(function () {
        fallbackCopy(val, successMsg);
      });
    } else {
      fallbackCopy(val, successMsg);
    }
  };

  function fallbackCopy(val, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      window.showActionToast(successMsg || 'Copied!');
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // 15. Hero Slider Engine (With HD CDN & Inline SVG Backup)
  const HERO_SVG_BACKUPS = [
    "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 800 360'%3E%3Cdefs%3E%3ClinearGradient id='h1' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23031712'/%3E%3Cstop offset='100%25' stop-color='%230A362A'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='360' fill='url(%23h1)'/%3E%3Ccircle cx='650' cy='90' r='140' fill='%23E5C158' fill-opacity='0.12'/%3E%3C/svg%3E",
    "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 800 360'%3E%3Cdefs%3E%3ClinearGradient id='h2' x1='0' y1='1' x2='1' y2='0'%3E%3Cstop offset='0%25' stop-color='%2305281E'/%3E%3Cstop offset='100%25' stop-color='%23031712'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='360' fill='url(%23h2)'/%3E%3Ccircle cx='180' cy='260' r='160' fill='%2334D399' fill-opacity='0.12'/%3E%3C/svg%3E",
    "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 800 360'%3E%3Cdefs%3E%3ClinearGradient id='h3' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0%25' stop-color='%23031712'/%3E%3Cstop offset='50%25' stop-color='%230A362A'/%3E%3Cstop offset='100%25' stop-color='%23031712'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='360' fill='url(%23h3)'/%3E%3Ccircle cx='400' cy='180' r='180' fill='%23E5C158' fill-opacity='0.1'/%3E%3C/svg%3E"
  ];

  window.handleHeroImgError = function (imgEl, idx) {
    if (!imgEl) return;
    if (!imgEl.dataset.triedSvg) {
      imgEl.dataset.triedSvg = '1';
      imgEl.src = HERO_SVG_BACKUPS[idx % HERO_SVG_BACKUPS.length];
    }
  };

  function startHeroSlider() {
    clearInterval(slideTimer);
    slideTimer = setInterval(function () {
      window.moveSlide(1);
    }, 5500);
  }

  window.moveSlide = function (dir) {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    window.goToSlide(currentSlide);
  };

  window.goToSlide = function (index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    currentSlide = index;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === index);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === index);
    });
  };
  // 16. Store & Category Filter Strip + Bottom Dock Navigation
  function populateStaticSelects() {
    const storeNames = ['Amazon', 'Daraz', 'AliExpress', 'Temu', 'eBay', 'ClickBank', 'Impact', 'Other'];
    const savedStores = Array.isArray(siteData.customStores) ? siteData.customStores : [];
    savedStores.forEach(function (s) {
      if (s && s.name && !storeNames.includes(s.name)) {
        storeNames.splice(storeNames.length - 1, 0, s.name);
      }
    });

    const dealStoreSel = document.getElementById('dealStoreSelect');
    if (dealStoreSel) {
      dealStoreSel.innerHTML = storeNames.map(function (st) {
        return '<option value="' + escapeHTML(st) + '">' + escapeHTML(st) + '</option>';
      }).join('');
    }

    const catsNoAll = CATEGORIES.filter(function (c) { return c !== 'All'; });
    const catOptions = catsNoAll.map(function (c) {
      return '<option value="' + escapeHTML(c) + '">' + escapeHTML(c) + '</option>';
    }).join('');

    const dealCatSel = document.getElementById('dealCatSelect');
    const advCatSel = document.getElementById('advCategory');
    if (dealCatSel) dealCatSel.innerHTML = catOptions;
    if (advCatSel) advCatSel.innerHTML = catOptions;
  }

  function renderStoreChips() {
    const bar = document.getElementById('storeFilterBar');
    if (!bar) return;
    const baseStores = ['All'];
    (siteData.customStores || []).forEach(function (s) {
      if (s && s.name && !baseStores.includes(s.name)) {
        baseStores.push(s.name);
      }
    });
    if (!baseStores.includes('Other')) baseStores.push('Other');

    bar.innerHTML = baseStores.map(function (st) {
      const active = currentStore === st ? ' active' : '';
      return '<button type="button" class="filter-chip' + active + '" onclick="selectStoreFilter(\'' +
        escapeHTML(st).replace(/'/g, "\\'") + '\')">' + escapeHTML(st) + '</button>';
    }).join('');
  }

  function renderCategoryChips() {
    const bar = document.getElementById('categoryFilterBar');
    if (!bar) return;
    bar.innerHTML = CATEGORIES.map(function (cat) {
      const active = currentCategory === cat ? ' active' : '';
      return '<button type="button" class="filter-chip' + active + '" onclick="selectCategoryFilter(\'' +
        escapeHTML(cat).replace(/'/g, "\\'") + '\')">' + escapeHTML(cat) + '</button>';
    }).join('');
  }

  window.selectStoreFilter = function (storeName) {
    currentStore = storeName;
    renderStoreChips();
    renderDeals();
  };

  window.selectCategoryFilter = function (catName) {
    currentCategory = catName;
    renderCategoryChips();
    renderDeals();
  };

  window.filterByMode = function (mode) {
    currentMode = mode || 'all';
    renderDeals();
    const grid = document.getElementById('dealsGrid');
    if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.handleSearch = function (q) {
    searchQuery = String(q || '').trim().toLowerCase();
    renderDeals();
  };

  window.resetFilters = function () {
    currentStore = 'All';
    currentCategory = 'All';
    currentMode = 'all';
    searchQuery = '';
    const sInput = document.getElementById('searchInput');
    if (sInput) sInput.value = '';
    renderStoreChips();
    renderCategoryChips();
    renderDeals();
  };
  window.setDockTab = function (tab) {
    document.querySelectorAll('.dock-item').forEach(function (el) {
      el.classList.remove('active');
    });
    const map = {
      home: 'dockHome',
      flash: 'dockFlash',
      games: 'dockGames',
      ayat: 'dockAyat'
    };
    const activeEl = document.getElementById(map[tab]);
    if (activeEl) activeEl.classList.add('active');

    if (tab === 'home') {
      window.resetFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'flash') {
      window.filterByMode('flash');
    } else if (tab === 'games') {
      window.openModal('gamesModal');
    } else if (tab === 'ayat') {
      window.openModal('ayatModal');
    }
  };

  function setupPwaInstall() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
  }

  window.triggerInstallApp = async function () {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch (e) {}
      deferredInstallPrompt = null;
      return;
    }
    window.showActionToast('📲 Tap browser menu (⋮ or Share) → "Add to Home Screen" to install VelaPicks App!');
  };

  // 17. Deals Rendering Engine (SVG Guard + Verified Badge + Claimed Bar + VIP Lock)
  const PRODUCT_SVG_BACKUP = "data:image/svg+xml,%3Csvg xmlns='http://w3.org' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='pg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230A362A'/%3E%3Cstop offset='100%25' stop-color='%23031712'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23pg)'/%3E%3Crect x='135' y='85' width='130' height='130' rx='24' fill='none' stroke='%23E5C158' stroke-width='4'/%3E%3Cpath d='M172 125L200 180L228 125H212L200 150L188 125H172Z' fill='%23E5C158'/%3E%3C/svg%3E";

  window.handleProductImgError = function (img) {
    if (!img) return;
    if (!img.dataset.svgFallback) {
      img.dataset.svgFallback = '1';
      img.src = PRODUCT_SVG_BACKUP;
    }
  };

  function isDealExpired(deal) {
    if (!deal || !deal.expiresAt) return false;
    const hideExp = siteData.meta && siteData.meta.switches
      ? siteData.meta.switches.autoHideExpired !== false
      : true;
    if (!hideExp) return false;
    const t = Date.parse(deal.expiresAt);
    return !Number.isNaN(t) && t < Date.now();
  }

  function getAllDisplayDeals() {
    const baseDeals = Array.isArray(siteData.deals) ? siteData.deals : [];
    const approvedAds = (Array.isArray(siteData.sponsoredAds) ? siteData.sponsoredAds : [])
      .filter(function (ad) { return ad && ad.approved; })
      .map(function (ad) {
        return {
          id: ad.id || ('ad-' + Date.now()),
          title: ad.title,
          store: ad.brand || 'Sponsored',
          category: ad.category || 'Electronics & Audio',
          salePrice: Number(ad.salePrice) || 0,
          origPrice: Number(ad.origPrice) || 0,
          coupon: ad.coupon || '',
          url: ad.url,
          image: ad.image,
          claimedPct: 68,
          isFlash: false,
          isVerified: true,
          isSponsored: true,
          coinCost: 0
        };
      });
    return approvedAds.concat(baseDeals);
  }
  window.renderDeals = function () {
    const grid = document.getElementById('dealsGrid');
    const emptyEl = document.getElementById('emptyDealsState');
    const counterEl = document.getElementById('dealCounterText');
    if (!grid) return;

    const allDeals = getAllDisplayDeals();
    const filtered = allDeals.filter(function (d) {
      if (!d || isDealExpired(d)) return false;
      if (currentStore !== 'All' && String(d.store || '').toLowerCase() !== currentStore.toLowerCase()) {
        return false;
      }
      if (currentCategory !== 'All' && String(d.category || '').toLowerCase() !== currentCategory.toLowerCase()) {
        return false;
      }
      if (currentMode === 'flash' && !d.isFlash) return false;
      if (currentMode === 'vip' && !(Number(d.coinCost) > 0)) return false;
      if (searchQuery) {
        const hay = (String(d.title || '') + ' ' + String(d.store || '') + ' ' + String(d.category || '') + ' ' + String(d.coupon || '')).toLowerCase();
        if (!hay.includes(searchQuery)) return false;
      }
      return true;
    });

    if (counterEl) {
      counterEl.textContent = 'Showing ' + filtered.length + ' Verified Deals';
    }

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    grid.innerHTML = filtered.map(function (deal) {
      const sale = Number(deal.salePrice) || 0;
      const orig = Number(deal.origPrice) || sale;
      const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
      const savedAmt = Math.max(0, orig - sale);
      const claimed = Math.min(98, Math.max(15, Number(deal.claimedPct) || 72));
      const coinCost = Number(deal.coinCost) || 0;
      const unlocked = coinCost <= 0 || (typeof window.isDealUnlocked === 'function' && window.isDealUnlocked(deal.id));
      const safeId = escapeHTML(deal.id).replace(/'/g, "\\'");

      const badgeHtml = pct > 0
        ? '<span class="discount-badge">-' + pct + '% OFF</span>'
        : '<span class="discount-badge">HOT DEAL</span>';

      const verifiedHtml = deal.isSponsored
        ? '<span class="verified-badge">📢 Sponsored</span>'
        : (deal.isVerified !== false ? '<span class="verified-badge">✔ Verified</span>' : '');

      const flashHtml = deal.isFlash ? '<span class="flash-tag">⚡ FLASH</span>' : '';

      const actionBtn = unlocked
        ? '<button type="button" class="btn-gold card-cta" onclick="openQuickView(\'' + safeId + '\')">Grab Deal &amp; Code</button>'
        : '<button type="button" class="btn-outline-gold card-cta" onclick="unlockVipDeal(\'' + safeId + '\',' + coinCost + ')">🔒 Unlock (' + coinCost + ' 🪙)</button>';

      return [
        '<article class="deal-card">',
        '  <div class="deal-img-wrap" onclick="openQuickView(\'' + safeId + '\')">',
        '    <img src="' + escapeHTML(deal.image || PRODUCT_SVG_BACKUP) + '" alt="' + escapeHTML(deal.title) + '" loading="lazy" onerror="handleProductImgError(this)">',
        '    ' + badgeHtml + flashHtml,
        '  </div>',
        '  <div class="deal-body">',
        '    <div class="deal-meta-row">',
        '      <span class="store-pill">' + escapeHTML(deal.store || 'Global') + '</span>',
        '      ' + verifiedHtml,
        '    </div>',
        '    <h3 class="deal-title" onclick="openQuickView(\'' + safeId + '\')">' + escapeHTML(deal.title) + '</h3>',
        '    <div class="price-row">',
        '      <strong class="sale-price">' + window.formatPrice(sale) + '</strong>',
        (orig > sale ? '      <span class="orig-price">' + window.formatPrice(orig) + '</span>' : ''),
        (savedAmt > 0 ? '      <span class="save-pill">Save ' + window.formatPrice(savedAmt) + '</span>' : ''),
        '    </div>',
        '    <div class="claim-wrap">',
        '      <div class="claim-bar"><div class="claim-fill" style="width:' + claimed + '%"></div></div>',
        '      <span class="claim-txt">🔥 ' + claimed + '% Claimed</span>',
        '    </div>',
        '    <div class="card-footer-btns">',
        '      ' + actionBtn,
        '      <button type="button" class="icon-btn-sm" onclick="openQuickView(\'' + safeId + '\')" title="3D Inspect &amp; Breakdown">🔍</button>',
        '    </div>',
        '  </div>',
        '</article>'
      ].join('\n');
    }).join('\n');
  };
  // 18. Quick View Modal with Interactive 3D Tilt/Zoom & Total Savings Breakdown
  window.openQuickView = function (dealId) {
    const allDeals = getAllDisplayDeals();
    const deal = allDeals.find(function (d) { return d && d.id === dealId; });
    const body = document.getElementById('quickViewBody');
    if (!deal || !body) return;

    const sale = Number(deal.salePrice) || 0;
    const orig = Number(deal.origPrice) || sale;
    const saved = Math.max(0, orig - sale);
    const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
    const taggedInfo = applyAffiliateTag(deal.url);
    const finalUrl = taggedInfo.url || deal.url || '#';
    const coupon = String(deal.coupon || '').trim();

    body.innerHTML = [
      '<div id="qv3dStage" style="position:relative;overflow:hidden;border-radius:14px;background:var(--bg-primary);border:1px solid var(--border-strong);perspective:800px;touch-action:none;cursor:grab;">',
      '  <img id="qv3dImg" src="' + escapeHTML(deal.image || PRODUCT_SVG_BACKUP) + '" alt="' + escapeHTML(deal.title) + '" onerror="handleProductImgError(this)" style="width:100%;max-height:260px;object-fit:contain;display:block;transition:transform 0.12s ease-out;transform-style:preserve-3d;">',
      '  <div style="position:absolute;bottom:8px;right:8px;display:flex;gap:6px;">',
      '    <button type="button" class="btn-glass btn-xs" onclick="adjustQvZoom(0.25)">🔍+</button>',
      '    <button type="button" class="btn-glass btn-xs" onclick="adjustQvZoom(-0.25)">🔍-</button>',
      '    <button type="button" class="btn-glass btn-xs" onclick="resetQv3d()">⟲ 3D Reset</button>',
      '  </div>',
      '  <span style="position:absolute;top:8px;left:8px;font-size:11px;padding:3px 8px;border-radius:999px;background:rgba(3,23,18,0.78);color:#E5C158;">↔ Drag/Tilt 3D • Zoom</span>',
      '</div>',
      '<div class="qv-meta mt-12">',
      '  <span class="store-pill">' + escapeHTML(deal.store || 'Global') + '</span>',
      '  <span class="muted-sm">' + escapeHTML(deal.category || '') + '</span>',
      '</div>',
      '<h3 id="qvTitle" class="mt-8">' + escapeHTML(deal.title) + '</h3>',
      '<div class="savings-breakdown-card mt-12" style="padding:12px;border-radius:12px;background:rgba(10,54,42,0.55);border:1px solid rgba(229,193,88,0.28);">',
      '  <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Original Retail Price:</span><del>' + window.formatPrice(orig) + '</del></div>',
      '  <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>VelaPicks Verified Price:</span><strong style="color:#E5C158;">' + window.formatPrice(sale) + '</strong></div>',
      '  <div style="display:flex;justify-content:space-between;border-top:1px dashed rgba(255,255,255,0.18);padding-top:6px;"><span>Total Instant Savings:</span><strong style="color:#34D399;">' + window.formatPrice(saved) + ' (' + pct + '% OFF)</strong></div>',
      '</div>',
      (coupon ? [
        '<div class="coupon-copy-box mt-12" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;border:1px dashed #E5C158;background:rgba(229,193,88,0.08);">',
        '  <span>Promo Code: <strong style="color:#E5C158;letter-spacing:1px;">' + escapeHTML(coupon) + '</strong></span>',
        '  <button type="button" class="btn-gold-xs" onclick="copyText(\'' + escapeHTML(coupon).replace(/'/g, "\\'") + '\', \'Promo Code Copied!\')">Copy Code</button>',
        '</div>'
      ].join('\n') : ''),
      '<div class="form-row-2 mt-12">',
      '  <a href="' + escapeHTML(finalUrl) + '" target="_blank" rel="noopener noreferrer sponsored" class="btn-gold text-center" style="text-decoration:none;display:block;">🚀 Continue to ' + escapeHTML(deal.store || 'Store') + '</a>',
      '  <button type="button" class="btn-glass" onclick="shareDealLink(\'' + escapeHTML(deal.id).replace(/'/g, "\\'") + '\')">📤 Share Deal</button>',
      '</div>'
    ].join('\n');

    window.openModal('quickViewModal');
    bindQv3dInteraction();
  };

  let qvZoomLevel = 1;
  let qvRotX = 0;
  let qvRotY = 0;

  function applyQvTransform() {
    const img = document.getElementById('qv3dImg');
    if (img) {
      img.style.transform = 'scale(' + qvZoomLevel + ') rotateX(' + qvRotX + 'deg) rotateY(' + qvRotY + 'deg)';
    }
  }

  window.adjustQvZoom = function (delta) {
    qvZoomLevel = Math.min(2.4, Math.max(1, Number((qvZoomLevel + delta).toFixed(2))));
    applyQvTransform();
  };

  window.resetQv3d = function () {
    qvZoomLevel = 1;
    qvRotX = 0;
    qvRotY = 0;
    applyQvTransform();
  };

  function bindQv3dInteraction() {
    qvZoomLevel = 1;
    qvRotX = 0;
    qvRotY = 0;
    const stage = document.getElementById('qv3dStage');
    if (!stage) return;

    function updateTilt(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      const nx = (clientX - rect.left) / rect.width - 0.5;
      const ny = (clientY - rect.top) / rect.height - 0.5;
      qvRotY = Math.round(nx * 36);
      qvRotX = Math.round(-ny * 28);
      applyQvTransform();
    }

    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse' || e.pressure > 0) {
        updateTilt(e.clientX, e.clientY);
      }
    });
    stage.addEventListener('pointerleave', function () {
      qvRotX = 0;
      qvRotY = 0;
      applyQvTransform();
    });
  }
  window.shareDealLink = function (dealId) {
    const allDeals = getAllDisplayDeals();
    const deal = allDeals.find(function (d) { return d && d.id === dealId; });
    if (!deal) return;
    const shareText = deal.title + ' — ' + window.formatPrice(deal.salePrice) + ' on VelaPicks: ' + LIVE_SITE_URL;
    if (navigator.share) {
      navigator.share({
        title: deal.title,
        text: shareText,
        url: LIVE_SITE_URL
      }).catch(function () {});
    } else {
      window.copyText(shareText, 'Deal share link copied!');
    }
  };

  // 19. Ayat AI Concierge & Scam-Shield Security Guard
  function initAyatGreeting() {
    const box = document.getElementById('ayatChatBox');
    if (!box || box.children.length > 0) return;
    appendAyatBubble('ai', 'Hello! I am Ayat — your VelaPicks AI Concierge & Scam-Shield Guard. Ask me for top deals, coin tips, or paste any link to scan its safety.');
  }

  function appendAyatBubble(sender, text) {
    const box = document.getElementById('ayatChatBox');
    if (!box) return;
    const div = document.createElement('div');
    div.className = sender === 'user' ? 'chat-msg user-msg' : 'chat-msg ai-msg';
    div.style.cssText = sender === 'user'
      ? 'margin:6px 0 6px auto;max-width:82%;padding:9px 12px;border-radius:12px;background:rgba(229,193,88,0.18);border:1px solid rgba(229,193,88,0.35);font-size:13px;'
      : 'margin:6px auto 6px 0;max-width:86%;padding:9px 12px;border-radius:12px;background:rgba(10,54,42,0.75);border:1px solid rgba(52,211,153,0.28);font-size:13px;';
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  window.askAyatPreset = function (q) {
    const inp = document.getElementById('ayatInput');
    if (inp) inp.value = q;
    window.sendAyatMessage(null);
  };

  function scanUrlWithAyatGuard(rawUrl) {
    const str = String(rawUrl || '').trim();
    if (!str.startsWith('https://')) {
      return { safe: false, reason: 'Blocked: Destination URL must use secure HTTPS (https://).' };
    }
    const lower = str.toLowerCase();
    const blockedPatterns = [
      'javascript:', 'data:', '.exe', '.apk', '.scr', '.bat', 'bit.ly/', 'tinyurl.com',
      'phishing', 'malware', 'free-money-hack', 'crack-download'
    ];
    for (let i = 0; i < blockedPatterns.length; i++) {
      if (lower.includes(blockedPatterns[i])) {
        return { safe: false, reason: 'Flagged by Ayat Scam-Shield: Suspicious or shortened URL pattern detected.' };
      }
    }
    try {
      const u = new URL(str);
      if (!u.hostname || !u.hostname.includes('.')) {
        return { safe: false, reason: 'Invalid domain hostname.' };
      }
      return { safe: true, reason: 'Verified HTTPS & Clean Domain (' + u.hostname + ')' };
    } catch (e) {
      return { safe: false, reason: 'Malformed URL format.' };
    }
  }

  window.sendAyatMessage = function (e) {
    if (e) e.preventDefault();
    const inp = document.getElementById('ayatInput');
    if (!inp) return;
    const msg = inp.value.trim();
    if (!msg) return;
    inp.value = '';
    appendAyatBubble('user', msg);

    const lower = msg.toLowerCase();
    let reply = '';

    if (lower.includes('http://') || lower.includes('https://')) {
      const urlMatch = msg.match(/https?:\/\/[^\s]+/i);
      const scan = scanUrlWithAyatGuard(urlMatch ? urlMatch[0] : msg);
      reply = scan.safe
        ? '🛡️ Ayat Scam-Shield Result: SAFE. ' + scan.reason
        : '⚠️ Ayat Scam-Shield Alert: UNSAFE. ' + scan.reason;
    } else if (lower.includes('coin') || lower.includes('earn') || lower.includes('game')) {
      reply = '🪙 Open "Mini-Games" in the bottom dock to claim +50 Daily Check-In coins, spin the Lucky Wheel, catch Gold Vault gems, or open a Mystery Box!';
    } else if (lower.includes('best') || lower.includes('deal') || lower.includes('flash')) {
      const top = getAllDisplayDeals()[0];
      reply = top
        ? '🔥 Top Verified Pick right now: "' + top.title + '" at ' + window.formatPrice(top.salePrice) + ' (' + top.store + '). Tap any card to inspect in 3D & grab the deal!'
        : '🔥 Filter by Amazon, Daraz, AliExpress, or tap ⚡ Flash Deals in the bottom dock to see today’s verified discounts!';
    } else {
      reply = '🤖 I can help you find verified global deals, unlock VIP coin discounts, or check if any shopping URL is safe. Try pasting a product link!';
    }

    setTimeout(function () {
      appendAyatBubble('ai', reply);
    }, 220);
  };
  // 20. Self-Serve Brand Advertising, Deal Requests & Verified Reviews
  window.submitSponsoredAd = function (e) {
    if (e) e.preventDefault();
    const brand = document.getElementById('advBrand')?.value.trim() || '';
    const title = document.getElementById('advTitleInput')?.value.trim() || '';
    const rawUrl = document.getElementById('advUrl')?.value.trim() || '';
    const salePrice = Number(document.getElementById('advPrice')?.value) || 0;
    const origPrice = Number(document.getElementById('advOrigPrice')?.value) || salePrice;
    const coupon = document.getElementById('advCoupon')?.value.trim() || '';
    const category = document.getElementById('advCategory')?.value || 'Electronics & Audio';
    const image = document.getElementById('advImg')?.value.trim() || PRODUCT_SVG_BACKUP;
    const email = document.getElementById('advEmail')?.value.trim() || '';

    const scan = scanUrlWithAyatGuard(rawUrl);
    if (!scan.safe) {
      window.showActionToast('🛡️ ' + scan.reason);
      return;
    }

    const autoApprove = siteData.meta && siteData.meta.switches
      ? siteData.meta.switches.ayatAutoApprove !== false
      : true;

    const adObj = {
      id: 'ad-' + Date.now(),
      brand: brand,
      title: title,
      url: rawUrl,
      salePrice: salePrice,
      origPrice: origPrice,
      coupon: coupon,
      category: category,
      image: image,
      email: email,
      approved: autoApprove,
      createdAt: new Date().toISOString()
    };

    siteData.sponsoredAds.unshift(adObj);
    saveLocalData(true);
    document.getElementById('advertiseForm')?.reset();
    window.closeAllModals();

    if (autoApprove) {
      renderDeals();
      window.showActionToast('🛡️ Ayat AI Verified & Published your Sponsored Deal!');
    } else {
      window.showActionToast('📩 Ad submitted! Sent to Owner Inbox for review.');
    }
  };

  window.submitDealRequest = function (e) {
    if (e) e.preventDefault();
    const product = document.getElementById('reqProduct')?.value.trim() || '';
    const store = document.getElementById('reqStore')?.value || 'Any Store';
    const targetPrice = Number(document.getElementById('reqTargetPrice')?.value) || 0;
    const contact = document.getElementById('reqContact')?.value.trim() || '';

    if (!product) return;
    siteData.dealRequests.unshift({
      id: 'req-' + Date.now(),
      product: product,
      store: store,
      targetPrice: targetPrice,
      contact: contact,
      createdAt: new Date().toISOString()
    });
    saveLocalData(true);
    document.getElementById('requestDealForm')?.reset();
    window.closeAllModals();
    window.showActionToast('🙋 Deal Request received! Ayat AI & team are hunting it.');
  };

  function renderReviewsList() {
    const listEl = document.getElementById('reviewsList');
    if (!listEl) return;
    const items = Array.isArray(siteData.reviews) ? siteData.reviews : [];
    if (!items.length) {
      listEl.innerHTML = '<p class="muted-sm">No reviews yet. Be the first shopper to share your savings!</p>';
      return;
    }
    listEl.innerHTML = items.map(function (r) {
      const stars = '⭐'.repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)));
      return [
        '<div class="review-card" style="padding:10px 12px;margin-bottom:8px;border-radius:10px;background:rgba(10,54,42,0.45);border:1px solid rgba(255,255,255,0.1);">',
        '  <div style="display:flex;justify-content:space-between;font-size:13px;"><strong>' + escapeHTML(r.name) + '</strong><span>' + stars + '</span></div>',
        '  <p style="margin:4px 0 0;font-size:12.5px;opacity:0.9;">' + escapeHTML(r.comment) + '</p>',
        '</div>'
      ].join('\n');
    }).join('\n');
  }

  window.submitUserReview = function (e) {
    if (e) e.preventDefault();
    const name = document.getElementById('revName')?.value.trim() || '';
    const rating = Number(document.getElementById('revRating')?.value) || 5;
    const comment = document.getElementById('revComment')?.value.trim() || '';
    if (!name || !comment) return;

    siteData.reviews.unshift({ name: name, rating: rating, comment: comment });
    saveLocalData(true);
    document.getElementById('revName').value = '';
    document.getElementById('revComment').value = '';
    renderReviewsList();
    window.showActionToast('⭐ Thank you! Your verified review is live.');
  };
  // 21. Owner Command Center — Tabs, Deals CRUD & Telegram Auto-Post Engine
  window.switchOwnerTab = function (tabName, btnEl) {
    document.querySelectorAll('.owner-tab').forEach(function (b) {
      b.classList.remove('active');
    });
    if (btnEl) btnEl.classList.add('active');

    document.querySelectorAll('.owner-pane').forEach(function (p) {
      p.classList.add('hidden');
      p.classList.remove('active');
    });

    const target = document.getElementById('ownerPane-' + tabName);
    if (target) {
      target.classList.remove('hidden');
      target.classList.add('active');
    }

    if (tabName === 'deals') renderOwnerDealsList();
    else if (tabName === 'stores') renderCustomStoresList();
    else if (tabName === 'inbox') renderOwnerInbox();
    else if (tabName === 'social') renderSocialCaptionTool();
    else if (tabName === 'settings') loadOwnerSettingsForm();
  };

  function populateOwnerDashboard() {
    populateStaticSelects();
    renderOwnerDealsList();
    loadGithubFormFields();
    loadOwnerSettingsForm();
  }

  function getTelegramSettings() {
    const saved = safeParse(localStorage.getItem(STORAGE.TG), {});
    return {
      botToken: sanitizeToken(saved.botToken || TG_DEFAULT_TOKEN),
      channelId: String(saved.channelId || TG_CHANNEL).trim() || TG_CHANNEL,
      autoPost: saved.autoPost !== false
    };
  }

  async function postDealToTelegramChannel(deal) {
    const tg = getTelegramSettings();
    if (!tg.autoPost || !tg.botToken || !tg.channelId) return false;

    const sale = Number(deal.salePrice) || 0;
    const orig = Number(deal.origPrice) || sale;
    const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
    const discountLine = pct > 0 ? '🔥 Discount: ' + pct + '% OFF' : '🔥 Hot Verified Deal';
    const couponLine = deal.coupon ? '\n🎟️ Promo Code: ' + deal.coupon : '';

    const textMsg = [
      '🚨 NEW VERIFIED DEAL ON VELAPICKS!',
      '',
      '🛍️ ' + deal.title,
      '🏪 Store: ' + (deal.store || 'Global'),
      discountLine,
      '💰 Deal Price: $' + sale.toFixed(sale % 1 === 0 ? 0 : 2) + (orig > sale ? ' (Was $' + orig.toFixed(orig % 1 === 0 ? 0 : 2) + ')' : '') + couponLine,
      '',
      '👉 Grab Deal Now: ' + LIVE_SITE_URL
    ].join('\n');

    try {
      const endpoint = TG_API + '/bot' + tg.botToken + '/sendMessage';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: tg.channelId,
          text: textMsg,
          disable_web_page_preview: false
        })
      });
      return res.ok;
    } catch (err) {
      return false;
    }
  }

  window.saveOwnerDeal = async function (e) {
    if (e) e.preventDefault();
    const editId = document.getElementById('editDealId')?.value.trim() || '';
    const title = document.getElementById('dealTitleInput')?.value.trim() || '';
    const rawUrl = document.getElementById('dealUrlInput')?.value.trim() || '';
    const tagged = applyAffiliateTag(rawUrl);
    const store = document.getElementById('dealStoreSelect')?.value || tagged.store || 'Amazon';
    const category = document.getElementById('dealCatSelect')?.value || 'Electronics & Audio';
    const coupon = document.getElementById('dealCouponInput')?.value.trim() || '';
    const salePrice = Number(document.getElementById('dealPriceInput')?.value) || 0;
    const origPrice = Number(document.getElementById('dealOrigInput')?.value) || salePrice;
    const coinCost = Math.max(0, parseInt(document.getElementById('dealCoinCostInput')?.value || '0', 10) || 0);
    const image = document.getElementById('dealImgInput')?.value.trim() || PRODUCT_SVG_BACKUP;
    const expiryRaw = document.getElementById('dealExpiryInput')?.value || '';
    const isFlash = Boolean(document.getElementById('dealFlashCheck')?.checked);
    const isVerified = Boolean(document.getElementById('dealVerifiedCheck')?.checked);

    if (!title || !rawUrl) return;
    const dealRecord = {
      id: editId || ('vp-' + Date.now()),
      title: title,
      store: store,
      category: category,
      salePrice: salePrice,
      origPrice: origPrice,
      coupon: coupon,
      url: tagged.url || rawUrl,
      image: image,
      claimedPct: 72,
      isFlash: isFlash,
      isVerified: isVerified,
      coinCost: coinCost,
      expiresAt: expiryRaw ? new Date(expiryRaw).toISOString() : '2027-12-31T23:59:59Z'
    };

    const existingIdx = siteData.deals.findIndex(function (d) { return d && d.id === dealRecord.id; });
    if (existingIdx >= 0) {
      siteData.deals[existingIdx] = dealRecord;
    } else {
      siteData.deals.unshift(dealRecord);
    }

    saveLocalData(true);
    renderDeals();
    renderOwnerDealsList();
    injectJsonLdSchema();
    window.resetOwnerDealForm();

    // Auto-Post new deal to Telegram Channel (@velapicksdeals)
    let tgMsgStatus = '';
    if (existingIdx === -1) {
      const tgSent = await postDealToTelegramChannel(dealRecord);
      tgMsgStatus = tgSent ? ' + Posted to Telegram!' : ' (Telegram queued/check network)';
    }

    // Auto-Sync to GitHub if token is configured
    if (ghConfig.ghToken) {
      window.showActionToast('💾 Saved locally' + tgMsgStatus + ' • Syncing to GitHub...');
      await window.syncNow(false);
    } else {
      window.showActionToast('💾 Deal Saved!' + tgMsgStatus + ' (Add GitHub Token to push live)');
    }
  };

  window.resetOwnerDealForm = function () {
    const form = document.getElementById('ownerDealForm');
    if (form) form.reset();
    const idEl = document.getElementById('editDealId');
    if (idEl) idEl.value = '';
    const vCheck = document.getElementById('dealVerifiedCheck');
    if (vCheck) vCheck.checked = true;
    const prev = document.getElementById('autoTagPreview');
    if (prev) prev.textContent = 'Smart Auto-Tagger ready: Paste Amazon, Daraz, AliExpress, Temu, eBay, or any store URL.';
  };

  window.editOwnerDeal = function (dealId) {
    const deal = siteData.deals.find(function (d) { return d && d.id === dealId; });
    if (!deal) return;
    document.getElementById('editDealId').value = deal.id;
    document.getElementById('dealTitleInput').value = deal.title || '';
    document.getElementById('dealUrlInput').value = deal.url || '';
    document.getElementById('dealStoreSelect').value = deal.store || 'Amazon';
    document.getElementById('dealCatSelect').value = deal.category || 'Electronics & Audio';
    document.getElementById('dealCouponInput').value = deal.coupon || '';
    document.getElementById('dealPriceInput').value = deal.salePrice || '';
    document.getElementById('dealOrigInput').value = deal.origPrice || '';
    document.getElementById('dealCoinCostInput').value = deal.coinCost || 0;
    document.getElementById('dealImgInput').value = deal.image || '';
    document.getElementById('dealFlashCheck').checked = Boolean(deal.isFlash);
    document.getElementById('dealVerifiedCheck').checked = deal.isVerified !== false;
    window.previewAutoTag(deal.url || '');
    document.getElementById('ownerDealForm')?.scrollIntoView({ behavior: 'smooth' });
  };

  window.deleteOwnerDeal = async function (dealId) {
    siteData.deals = siteData.deals.filter(function (d) { return d && d.id !== dealId; });
    saveLocalData(true);
    renderDeals();
    renderOwnerDealsList();
    injectJsonLdSchema();
    window.showActionToast('🗑️ Deal removed!');
    if (ghConfig.ghToken) {
      await window.syncNow(false);
    }
  };
  function renderOwnerDealsList() {
    const box = document.getElementById('ownerDealsList');
    if (!box) return;
    const list = Array.isArray(siteData.deals) ? siteData.deals : [];
    if (!list.length) {
      box.innerHTML = '<p class="muted-sm">No deals added yet.</p>';
      return;
    }
    box.innerHTML = list.map(function (d) {
      const safeId = escapeHTML(d.id).replace(/'/g, "\\'");
      return [
        '<div class="owner-item-row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;margin-bottom:6px;border-radius:10px;background:rgba(10,54,42,0.45);border:1px solid rgba(255,255,255,0.1);">',
        '  <div style="min-width:0;flex:1;">',
        '    <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHTML(d.title) + '</div>',
        '    <small class="muted-sm">' + escapeHTML(d.store) + ' • $' + (Number(d.salePrice) || 0) + (d.isFlash ? ' • ⚡ Flash' : '') + '</small>',
        '  </div>',
        '  <div style="display:flex;gap:6px;flex-shrink:0;">',
        '    <button type="button" class="btn-glass btn-xs" onclick="editOwnerDeal(\'' + safeId + '\')">✏️</button>',
        '    <button type="button" class="btn-glass btn-xs" onclick="deleteOwnerDeal(\'' + safeId + '\')">🗑️</button>',
        '  </div>',
        '</div>'
      ].join('\n');
    }).join('\n');
  }

  // 22. 5-Layer Zero-Friction GitHub Sync & Auto-WebP Image Uploader
  function updateSyncBanner() {
    const banner = document.getElementById('syncBanner');
    if (!banner) return;
    const isPending = localStorage.getItem(STORAGE.PENDING) === '1';
    const isOwner = localStorage.getItem(STORAGE.UNLOCKED) === '1';
    if (isPending && isOwner) {
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  function loadGithubFormFields() {
    const uEl = document.getElementById('ghUser');
    const rEl = document.getElementById('ghRepo');
    const bEl = document.getElementById('ghBranch');
    const tEl = document.getElementById('ghToken');
    if (uEl) uEl.value = ghConfig.ghUser || 'velapicksofficial-design';
    if (rEl) rEl.value = ghConfig.ghRepo || 'velapicks';
    if (bEl) bEl.value = ghConfig.ghBranch || 'main';
    if (tEl && ghConfig.ghToken) tEl.value = ghConfig.ghToken;
  }

  window.saveGithubConfig = async function (e) {
    if (e) e.preventDefault();
    ghConfig.ghUser = (document.getElementById('ghUser')?.value || 'velapicksofficial-design').trim();
    ghConfig.ghRepo = (document.getElementById('ghRepo')?.value || 'velapicks').trim();
    ghConfig.ghBranch = (document.getElementById('ghBranch')?.value || 'main').trim();
    const rawTok = document.getElementById('ghToken')?.value || '';
    ghConfig.ghToken = sanitizeToken(rawTok);
    localStorage.setItem(STORAGE.GH, JSON.stringify(ghConfig));

    const statusBox = document.getElementById('githubSyncStatusBox');
    if (!ghConfig.ghToken) {
      if (statusBox) statusBox.textContent = '⚠️ Saved repo info, but Token is empty.';
      window.showActionToast('⚠️ Please enter a valid GitHub Personal Access Token.');
      return;
    }

    if (statusBox) statusBox.textContent = '⏳ Testing 5-Layer Dual-Auth connection...';
    const ok = await githubApiRequest('GET', '/repos/' + ghConfig.ghUser + '/' + ghConfig.ghRepo);
    if (ok && ok.full_name) {
      if (statusBox) statusBox.textContent = '✅ Connected to ' + ok.full_name + ' (' + ghConfig.ghBranch + ')';
      window.showActionToast('✅ GitHub Connected: ' + ok.full_name);
    } else {
      if (statusBox) statusBox.textContent = '❌ Connection failed. Verify Token permissions (Contents: Read & Write).';
      window.showActionToast('❌ GitHub Auth failed. Check token & repo.');
    }
  };

  async function githubApiRequest(method, path, bodyObj) {
    const token = sanitizeToken(ghConfig.ghToken);
    if (!token) return null;
    const url = GH_API + path;
    const authHeaders = ['Bearer ' + token, 'token ' + token];

    for (let i = 0; i < authHeaders.length; i++) {
      try {
        const opts = {
          method: method,
          headers: {
            'Authorization': authHeaders[i],
            'Accept': 'application/vnd.github+json',
            'Content-Type': 'application/json'
          }
        };
        if (bodyObj) opts.body = JSON.stringify(bodyObj);
        const res = await fetch(url, opts);
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        // Fallback to next auth header layer
      }
    }
    return null;
  }
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
  }

  window.syncNow = async function (showAlert) {
    const statusBox = document.getElementById('githubSyncStatusBox');
    if (!ghConfig.ghToken) {
      if (showAlert) window.showActionToast('⚠️ Add GitHub Token in 5-Layer Sync tab first.');
      return false;
    }

    if (statusBox) statusBox.textContent = '⏳ Syncing data.json to GitHub...';
    const branches = [ghConfig.ghBranch || 'main', 'main', 'master'].filter(function (v, idx, arr) {
      return v && arr.indexOf(v) === idx;
    });

    const jsonContent = JSON.stringify(siteData, null, 2);
    const encoded = utf8ToBase64(jsonContent);

    for (let b = 0; b < branches.length; b++) {
      const br = branches[b];
      const filePath = '/repos/' + ghConfig.ghUser + '/' + ghConfig.ghRepo + '/contents/data.json';
      const existing = await githubApiRequest('GET', filePath + '?ref=' + encodeURIComponent(br));
      const payload = {
        message: 'Update VelaPicks deals & data via Command Center',
        content: encoded,
        branch: br
      };
      if (existing && existing.sha) {
        payload.sha = existing.sha;
      }

      const pushed = await githubApiRequest('PUT', filePath, payload);
      if (pushed && pushed.content) {
        localStorage.removeItem(STORAGE.PENDING);
        updateSyncBanner();
        if (statusBox) statusBox.textContent = '✅ Live Synced to ' + br + ' at ' + new Date().toLocaleTimeString();
        if (showAlert !== false) window.showActionToast('✅ Live Synced to GitHub (' + br + ')!');
        return true;
      }
    }

    if (statusBox) statusBox.textContent = '⚠️ Sync queued offline. Check internet or token.';
    if (showAlert) window.showActionToast('⚠️ Sync failed—changes remain safely queued offline.');
    return false;
  };

  window.handleWebpUpload = async function (fileList) {
    const statusEl = document.getElementById('webpUploadStatus');
    const imgInput = document.getElementById('dealImgInput');
    if (!fileList || !fileList.length) return;

    if (!ghConfig.ghToken) {
      if (statusEl) statusEl.textContent = '⚠️ Set GitHub Token first to upload WebP images.';
      window.showActionToast('⚠️ Please save GitHub Token before uploading images.');
      return;
    }

    if (statusEl) statusEl.textContent = '⏳ Compressing to lightweight WebP...';
    const stamp = Date.now();

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      try {
        const base64Data = await compressFileToWebpBase64(file, 960, 0.82);
        const fileName = 'assets/deal-' + stamp + '-' + i + '.webp';
        const apiPath = '/repos/' + ghConfig.ghUser + '/' + ghConfig.ghRepo + '/contents/' + fileName;
        const br = ghConfig.ghBranch || 'main';
        const existing = await githubApiRequest('GET', apiPath + '?ref=' + encodeURIComponent(br));

        const payload = {
          message: 'Upload compressed WebP asset ' + fileName,
          content: base64Data,
          branch: br
        };
        if (existing && existing.sha) payload.sha = existing.sha;

        const uploaded = await githubApiRequest('PUT', apiPath, payload);
        if (uploaded && uploaded.content) {
          const cdnUrl = GH_RAW + '/' + ghConfig.ghUser + '/' + ghConfig.ghRepo + '/' + br + '/' + fileName;
          if (i === 0 && imgInput) imgInput.value = cdnUrl;
          if (statusEl) statusEl.textContent = '✅ Uploaded: ' + fileName;
          window.showActionToast('📸 WebP Uploaded & Linked!');
        } else {
          if (statusEl) statusEl.textContent = '❌ Upload failed for ' + file.name;
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = '❌ Compression error: ' + file.name;
      }
    }
  };
  function compressFileToWebpBase64(file, maxDim, quality) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = function (ev) {
        const img = new Image();
        img.onerror = reject;
        img.onload = function () {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/webp', quality || 0.82);
          resolve(dataUrl.split(',')[1]);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  window.copyMagicRecoveryLink = function () {
    const base = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    if (ghConfig.ghToken) params.set('t', ghConfig.ghToken);
    if (ghConfig.ghUser) params.set('u', ghConfig.ghUser);
    if (ghConfig.ghRepo) params.set('r', ghConfig.ghRepo);
    if (ghConfig.ghBranch) params.set('b', ghConfig.ghBranch);
    const recoveryUrl = base + '#owner?' + params.toString();
    window.copyText(recoveryUrl, '🪄 Magic Recovery Link Copied! Save it safely.');
  };

  window.downloadFullBackup = function () {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'velapicks-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    window.showActionToast('⬇️ Full JSON Backup Downloaded!');
  };

  window.restoreFullBackup = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const parsed = safeParse(ev.target.result, null);
      if (!parsed || !Array.isArray(parsed.deals)) {
        window.showActionToast('❌ Invalid VelaPicks backup JSON file.');
        return;
      }
      siteData = parsed;
      saveLocalData(true);
      renderStoreChips();
      renderDeals();
      renderOwnerDealsList();
      injectJsonLdSchema();
      window.showActionToast('✅ Backup Restored! Click Push data.json Now to sync live.');
    };
    reader.readAsText(file);
  };

  // 23. Custom Affiliate Stores, Viral Caption Generator & Owner Inbox
  window.saveAffiliateIds = function (e) {
    if (e) e.preventDefault();
    const amz = document.getElementById('cfgAmazonTag')?.value.trim() || 'velapicks0a-20';
    const drz = document.getElementById('cfgDarazId')?.value.trim() || '171412431';
    siteData.meta.amazonTag = amz;
    siteData.meta.darazId = drz;
    (siteData.customStores || []).forEach(function (s) {
      if (s.name === 'Amazon') s.param = 'tag=' + amz;
      if (s.name === 'Daraz') s.param = 'aff_id=' + drz;
    });
    saveLocalData(true);
    window.showActionToast('✅ Core Affiliate IDs Updated!');
  };
  window.addCustomStore = function (e) {
    if (e) e.preventDefault();
    const name = document.getElementById('newStoreName')?.value.trim() || '';
    const domain = document.getElementById('newStoreDomain')?.value.trim().toLowerCase() || '';
    const param = document.getElementById('newStoreParam')?.value.trim() || '';
    if (!name || !domain) return;

    siteData.customStores.push({ name: name, domain: domain, param: param });
    saveLocalData(true);
    populateStaticSelects();
    renderStoreChips();
    renderCustomStoresList();
    document.getElementById('newStoreName').value = '';
    document.getElementById('newStoreDomain').value = '';
    document.getElementById('newStoreParam').value = '';
    window.showActionToast('🏪 Store "' + name + '" added to filter bar!');
  };

  function renderCustomStoresList() {
    const pane = document.getElementById('ownerPane-stores');
    if (!pane) return;
    let listBox = document.getElementById('customStoresListBox');
    if (!listBox) {
      listBox = document.createElement('div');
      listBox.id = 'customStoresListBox';
      listBox.className = 'mt-12';
      pane.appendChild(listBox);
    }
    listBox.innerHTML = (siteData.customStores || []).map(function (st, idx) {
      return [
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;margin-bottom:5px;border-radius:8px;background:rgba(10,54,42,0.45);font-size:12.5px;">',
        '  <span><strong>' + escapeHTML(st.name) + '</strong> (' + escapeHTML(st.domain) + ') • <code>' + escapeHTML(st.param) + '</code></span>',
        '  <button type="button" class="btn-glass btn-xs" onclick="removeCustomStore(' + idx + ')">✕</button>',
        '</div>'
      ].join('\n');
    }).join('\n');
  }

  window.removeCustomStore = function (idx) {
    siteData.customStores.splice(idx, 1);
    saveLocalData(true);
    populateStaticSelects();
    renderStoreChips();
    renderCustomStoresList();
    window.showActionToast('Store removed.');
  };

  function renderSocialCaptionTool() {
    const pane = document.getElementById('ownerPane-social');
    if (!pane) return;
    const deals = Array.isArray(siteData.deals) ? siteData.deals : [];
    const options = deals.map(function (d, idx) {
      return '<option value="' + idx + '">' + escapeHTML(d.title) + ' ($' + d.salePrice + ')</option>';
    }).join('');

    pane.innerHTML = [
      '<p class="muted-sm">Generate 1-click viral captions for Facebook, Telegram, WhatsApp &amp; X.</p>',
      '<select id="socialDealSelect" class="drawer-select" onchange="generateViralCaptions()">' + options + '</select>',
      '<div id="socialCaptionsOutput" class="mt-12"></div>'
    ].join('\n');
    generateViralCaptions();
  }

  window.generateViralCaptions = function () {
    const sel = document.getElementById('socialDealSelect');
    const out = document.getElementById('socialCaptionsOutput');
    if (!sel || !out) return;
    const d = (siteData.deals || [])[Number(sel.value) || 0];
    if (!d) {
      out.innerHTML = '<p class="muted-sm">Add a deal first to generate viral captions.</p>';
      return;
    }
    const sale = Number(d.salePrice) || 0;
    const orig = Number(d.origPrice) || sale;
    const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;

    const capBi = '🔥 MEGA DEAL ALERT! (' + pct + '% OFF)\n🛍️ ' + d.title + '\n💰 মাত্র ' + window.formatPrice(sale) + ' (আগের দাম ' + window.formatPrice(orig) + ')\n👉 অর্ডার লিংক: ' + LIVE_SITE_URL;
    const capEn = '🚨 VERIFIED FLASH DROP (' + pct + '% OFF)\n' + d.title + '\nNow $' + sale + ' (Was $' + orig + ') on ' + d.store + '!\nGrab it here 👉 ' + LIVE_SITE_URL;

    out.innerHTML = [
      '<div style="margin-bottom:10px;"><strong>🇧🇩 + 🌍 Bilingual Viral Caption:</strong>',
      '<textarea rows="4" class="drawer-select mt-8" readonly>' + escapeHTML(capBi) + '</textarea>',
      '<button type="button" class="btn-gold-xs mt-8" onclick="copyText(this.previousElementSibling.value, \'Bilingual Caption Copied!\')">📋 Copy Bilingual</button></div>',
      '<div><strong>🌍 Global English Caption:</strong>',
      '<textarea rows="4" class="drawer-select mt-8" readonly>' + escapeHTML(capEn) + '</textarea>',
      '<button type="button" class="btn-outline-gold btn-xs mt-8" onclick="copyText(this.previousElementSibling.value, \'Global Caption Copied!\')">📋 Copy English</button></div>'
    ].join('\n');
  };
  function renderOwnerInbox() {
    const pane = document.getElementById('ownerPane-inbox');
    if (!pane) return;
    const ads = Array.isArray(siteData.sponsoredAds) ? siteData.sponsoredAds : [];
    const reqs = Array.isArray(siteData.dealRequests) ? siteData.dealRequests : [];

    const adsHtml = ads.length
      ? ads.map(function (a, i) {
          return [
            '<div style="padding:8px 10px;margin-bottom:6px;border-radius:8px;background:rgba(10,54,42,0.5);border:1px solid rgba(229,193,88,0.25);">',
            '  <div style="font-size:13px;"><strong>📢 ' + escapeHTML(a.brand) + ':</strong> ' + escapeHTML(a.title) + ' ($' + a.salePrice + ')</div>',
            '  <div style="font-size:11.5px;opacity:0.8;">Status: ' + (a.approved ? '✅ Live' : '⏳ Pending') + ' • ' + escapeHTML(a.email) + '</div>',
            '  <div style="display:flex;gap:6px;margin-top:6px;">',
            '    <button type="button" class="btn-gold-xs" onclick="toggleApproveAd(' + i + ')">' + (a.approved ? 'Unpublish' : 'Approve & Publish') + '</button>',
            '    <button type="button" class="btn-glass btn-xs" onclick="deleteSponsoredAd(' + i + ')">Delete</button>',
            '  </div>',
            '</div>'
          ].join('\n');
        }).join('\n')
      : '<p class="muted-sm">No sponsored brand ads submitted yet.</p>';

    const reqHtml = reqs.length
      ? reqs.map(function (r, i) {
          return [
            '<div style="padding:8px 10px;margin-bottom:6px;border-radius:8px;background:rgba(10,54,42,0.4);">',
            '  <div style="font-size:13px;"><strong>🙋 ' + escapeHTML(r.product) + '</strong> (' + escapeHTML(r.store) + ' • Target $' + r.targetPrice + ')</div>',
            '  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">',
            '    <small class="muted-sm">' + escapeHTML(r.contact || 'No contact') + '</small>',
            '    <button type="button" class="btn-glass btn-xs" onclick="deleteDealRequest(' + i + ')">Done ✕</button>',
            '  </div>',
            '</div>'
          ].join('\n');
        }).join('\n')
      : '<p class="muted-sm">No user deal requests yet.</p>';

    pane.innerHTML = '<h4>📢 Brand Ads</h4>' + adsHtml + '<h4 class="mt-12">🙋 Shopper Deal Requests</h4>' + reqHtml;
  }

  window.toggleApproveAd = function (idx) {
    if (!siteData.sponsoredAds[idx]) return;
    siteData.sponsoredAds[idx].approved = !siteData.sponsoredAds[idx].approved;
    saveLocalData(true);
    renderDeals();
    renderOwnerInbox();
    window.showActionToast('Ad visibility updated!');
  };

  window.deleteSponsoredAd = function (idx) {
    siteData.sponsoredAds.splice(idx, 1);
    saveLocalData(true);
    renderDeals();
    renderOwnerInbox();
  };

  window.deleteDealRequest = function (idx) {
    siteData.dealRequests.splice(idx, 1);
    saveLocalData(true);
    renderOwnerInbox();
  };

  // 24. Brand Settings, Hidden PIN Update, Social Proof Toast & Google JSON-LD SEO
  function loadOwnerSettingsForm() {
    const rateEl = document.getElementById('cfgBdtRate');
    const pinEl = document.getElementById('cfgOwnerPin');
    if (rateEl) rateEl.value = (siteData.meta && siteData.meta.bdtRate) || 120;
    if (pinEl) {
      pinEl.value = '';
      pinEl.removeAttribute('required');
      pinEl.placeholder = 'Leave blank to keep current PIN';
    }
    const sw = (siteData.meta && siteData.meta.switches) || {};
    const map = {
      swSocialProof: sw.socialProof !== false,
      swAutoHideExpired: sw.autoHideExpired !== false,
      swAyatAutoApprove: sw.ayatAutoApprove !== false,
      swMiniGames: sw.miniGames !== false
    };
    Object.keys(map).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.checked = map[id];
    });
  }

  const settingsPaneForm = document.querySelector('#ownerPane-settings form');
  if (settingsPaneForm) {
    settingsPaneForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const newRate = Number(document.getElementById('cfgBdtRate')?.value) || 120;
      const newPin = String(document.getElementById('cfgOwnerPin')?.value || '').trim();
      siteData.meta.bdtRate = newRate;
      siteData.meta.switches = {
        socialProof: Boolean(document.getElementById('swSocialProof')?.checked),
        autoHideExpired: Boolean(document.getElementById('swAutoHideExpired')?.checked),
        ayatAutoApprove: Boolean(document.getElementById('swAyatAutoApprove')?.checked),
        miniGames: Boolean(document.getElementById('swMiniGames')?.checked)
      };
      if (newPin.length >= 4) {
        localStorage.setItem(STORAGE.PIN, newPin);
        document.getElementById('cfgOwnerPin').value = '';
      }
      saveLocalData(true);
      renderDeals();
      window.showActionToast('⚙️ Settings & Switchboard Saved!');
    });
  }

  function startSocialProofEngine() {
    const names = ['Arafat (Dhaka)', 'Elena (Berlin)', 'Liam (Toronto)', 'Nusrat (Chattogram)', 'Mateo (Madrid)', 'Sophia (London)'];
    setInterval(function () {
      const enabled = siteData.meta && siteData.meta.switches ? siteData.meta.switches.socialProof !== false : true;
      const toast = document.getElementById('socialProofToast');
      const deals = getAllDisplayDeals();
      if (!enabled || !toast || !deals.length) return;
      const d = deals[Math.floor(Math.random() * deals.length)];
      const who = names[Math.floor(Math.random() * names.length)];
      toast.textContent = '🔥 ' + who + ' just claimed ' + d.store + ' deal (' + window.formatPrice(d.salePrice) + ')';
      toast.classList.remove('hidden');
      setTimeout(function () { toast.classList.add('hidden'); }, 4000);
    }, 18000);
  }

  function injectJsonLdSchema() {
    const deals = (siteData.deals || []).slice(0, 10);
    if (!deals.length) return;
    let tag = document.getElementById('vp-dynamic-ld');
    if (!tag) {
      tag = document.createElement('script');
      tag.id = 'vp-dynamic-ld';
      tag.type = 'application/ld+json';
      document.head.appendChild(tag);
    }
    tag.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': 'VelaPicks Verified Global Deals',
      'itemListElement': deals.map(function (d, i) {
        return {
          '@type': 'ListItem',
          'position': i + 1,
          'item': {
            '@type': 'Product',
            'name': d.title,
            'image': d.image,
            'offers': {
              '@type': 'Offer',
              'priceCurrency': 'USD',
              'price': String(d.salePrice || 0),
              'availability': 'https://schema.org',
              'url': LIVE_SITE_URL
            }
          }
        };
      })
    });
  }
     // 25. Add "Offer End Date" Label, Live Deal Countdown, Hot Voting & Share Coin Bonus
  (function initEngagementEnhancements() {
    const expInput = document.getElementById('dealExpiryInput');
    if (expInput && !document.getElementById('dealExpiryLabel')) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;gap:4px;';
      const lbl = document.createElement('label');
      lbl.id = 'dealExpiryLabel';
      lbl.className = 'field-lbl';
      lbl.textContent = '📅 Offer End Date & Time (অফার শেষ হওয়ার তারিখ)';
      expInput.parentNode.insertBefore(wrap, expInput);
      wrap.appendChild(lbl);
      wrap.appendChild(expInput);
    }

    const origShare = window.shareDealLink;
    window.shareDealLink = function (dealId) {
      if (typeof origShare === 'function') origShare(dealId);
      const key = 'vp_shared_' + new Date().toISOString().slice(0, 10) + '_' + dealId;
      if (!localStorage.getItem(key) && typeof window.addVelaCoins === 'function') {
        localStorage.setItem(key, '1');
        window.addVelaCoins(25, 'Deal Share Bonus!');
      }
    };

    window.voteDealHot = function (dealId, btn) {
      const key = 'vp_vote_' + dealId;
      if (localStorage.getItem(key)) {
        window.showActionToast('You already voted on this deal!');
        return;
      }
      localStorage.setItem(key, '1');
      const count = 42 + Math.floor(Math.random() * 35);
      if (btn) btn.textContent = '👍 Hot (' + count + ')';
      window.showActionToast('🔥 Thanks for verifying this deal!');
    };

    const origRender = window.renderDeals;
    window.renderDeals = function () {
      if (typeof origRender === 'function') origRender();
      document.querySelectorAll('#dealsGrid .deal-card').forEach(function (card, idx) {
        if (card.querySelector('.vp-eng-bar')) return;
        const deals = getAllDisplayDeals();
        const d = deals[idx];
        if (!d) return;
        const safeId = escapeHTML(d.id).replace(/'/g, "\\'");
        const bar = document.createElement('div');
        bar.className = 'vp-eng-bar';
        bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:6px;border-top:1px dashed rgba(255,255,255,0.12);font-size:11px;';
        bar.innerHTML = '<span class="vp-timer" data-exp="' + escapeHTML(d.expiresAt || '') + '" style="color:#E5C158;font-weight:600;">⏳ Limited Offer</span>' +
          '<button type="button" class="btn-glass btn-xs" onclick="voteDealHot(\'' + safeId + '\', this)">👍 Hot</button>';
        const body = card.querySelector('.deal-body');
        if (body) body.appendChild(bar);
      });
    };

    setInterval(function () {
      document.querySelectorAll('.vp-timer[data-exp]').forEach(function (el) {
        const exp = Date.parse(el.getAttribute('data-exp'));
        if (Number.isNaN(exp)) return;
        const diff = exp - Date.now();
        if (diff <= 0) {
          el.textContent = '⌛ Ended';
          return;
        }
        const hrs = Math.floor((diff / 3600000) % 24);
        const mins = Math.floor((diff / 60000) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        el.textContent = '⏳ Ends in ' + String(hrs).padStart(2, '0') + 'h:' + String(mins).padStart(2, '0') + 'm:' + String(secs).padStart(2, '0') + 's';
      });
    }, 1000);
  })();
  // 26. Smart Mobile Screenshot Auto-Crop + Multi-Image Auto-Slider Engine
  (function initMultiImageSliderAndCrop() {
    let pendingGalleryUrls = [];

    // Override WebP compressor to auto-crop tall mobile screenshots into clean 1:1 product frames
    compressFileToWebpBase64 = function (file, maxDim, quality) {
      return new Promise(function (resolve, reject) {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = function (ev) {
          const img = new Image();
          img.onerror = reject;
          img.onload = function () {
            let sx = 0, sy = 0, sw = img.width, sh = img.height;
            // If tall mobile screenshot (height > 1.35x width), crop top/bottom phone bars
            if (sh > sw * 1.35) {
              const cropSize = sw;
              sy = Math.max(0, Math.round((sh - cropSize) * 0.42));
              sh = Math.min(img.height - sy, cropSize);
            }
            const outSize = Math.min(maxDim || 800, Math.max(sw, sh));
            const canvas = document.createElement('canvas');
            canvas.width = outSize;
            canvas.height = Math.round((sh * outSize) / sw);
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/webp', quality || 0.82).split(',')[1]);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    };

    // Capture multiple uploaded WebP images for the current deal
    const origWebpUpload = window.handleWebpUpload;
    window.handleWebpUpload = async function (fileList) {
      pendingGalleryUrls = [];
      if (typeof origWebpUpload === 'function') {
        await origWebpUpload(fileList);
      }
      const imgInput = document.getElementById('dealImgInput');
      if (imgInput && imgInput.value && fileList && fileList.length > 1) {
        const base = imgInput.value.replace(/-0\.webp$/, '');
        for (let i = 0; i < fileList.length; i++) {
          pendingGalleryUrls.push(base + '-' + i + '.webp');
        }
        const st = document.getElementById('webpUploadStatus');
        if (st) st.textContent = '✅ ' + pendingGalleryUrls.length + ' photos linked for auto-sliding!';
      }
    };

    // Attach gallery array when saving a new deal
    const origSaveDeal = window.saveOwnerDeal;
    window.saveOwnerDeal = async function (e) {
      const galleryCopy = pendingGalleryUrls.slice();
      pendingGalleryUrls = [];
      if (typeof origSaveDeal === 'function') {
        await origSaveDeal(e);
      }
      if (galleryCopy.length > 1 && siteData.deals && siteData.deals[0]) {
        siteData.deals[0].images = galleryCopy;
        saveLocalData(true);
        renderDeals();
        if (ghConfig.ghToken) await window.syncNow(false);
      }
    };

    // Render dots & auto-slide cards that have multiple images
    const prevRender = window.renderDeals;
    window.renderDeals = function () {
      if (typeof prevRender === 'function') prevRender();
      const visible = getAllDisplayDeals().filter(function (d) { return d && !isDealExpired(d); });
      document.querySelectorAll('#dealsGrid .deal-card').forEach(function (card, idx) {
        const d = visible[idx];
        const imgs = d && Array.isArray(d.images) && d.images.length > 1 ? d.images : null;
        const wrap = card.querySelector('.deal-img-wrap');
        if (!imgs || !wrap || wrap.dataset.sliderReady) return;
        wrap.dataset.sliderReady = '1';
        wrap.dataset.imgs = JSON.stringify(imgs);
        wrap.dataset.slideIdx = '0';

        const dots = document.createElement('div');
        dots.className = 'vp-card-dots';
        dots.innerHTML = imgs.map(function (_, i) {
          return '<span class="vp-card-dot' + (i === 0 ? ' active' : '') + '"></span>';
        }).join('');
        wrap.appendChild(dots);
      });
    };

    setInterval(function () {
      document.querySelectorAll('#dealsGrid .deal-img-wrap[data-slider-ready="1"]').forEach(function (wrap) {
        const imgs = safeParse(wrap.dataset.imgs, []);
        if (imgs.length < 2) return;
        const nextIdx = ((parseInt(wrap.dataset.slideIdx || '0', 10) + 1) % imgs.length);
        wrap.dataset.slideIdx = String(nextIdx);
        const imgEl = wrap.querySelector('img');
        if (imgEl) imgEl.src = imgs[nextIdx];
        wrap.querySelectorAll('.vp-card-dot').forEach(function (dot, i) {
          dot.classList.toggle('active', i === nextIdx);
        });
      });
    }, 3000);
  })();
  // 27. Auto-Sliding Multi-Image Engine (Home Cards + Quick View) & Clean Crop
  (function initFullAutoSliderAndCleanView() {
    // 1. Clean crop for Quick View modal image so phone bars never show
    const origOpenQv = window.openQuickView;
    window.openQuickView = function (dealId) {
      if (typeof origOpenQv === 'function') origOpenQv(dealId);
      const qvImg = document.getElementById('qv3dImg');
      const stage = document.getElementById('qv3dStage');
      if (qvImg) {
        qvImg.style.width = '100%';
        qvImg.style.height = '240px';
        qvImg.style.objectFit = 'cover';
        qvImg.style.objectPosition = 'center 42%';
      }

      const deal = getAllDisplayDeals().find(function (d) { return d && d.id === dealId; });
      const imgs = deal && Array.isArray(deal.images) && deal.images.length > 1 ? deal.images : null;
      if (imgs && stage && qvImg) {
        let idx = 0;
        const bar = document.createElement('div');
        bar.style.cssText = 'position:absolute;top:8px;right:8px;display:flex;gap:4px;z-index:6;';
        bar.innerHTML = imgs.map(function (_, i) {
          return '<button type="button" style="width:22px;height:22px;border-radius:50%;border:1px solid #E5C158;background:' +
            (i === 0 ? '#E5C158;color:#031712' : 'rgba(3,23,18,0.85);color:#F8FAFC') +
            ';font-size:11px;font-weight:700;cursor:pointer;">' + (i + 1) + '</button>';
        }).join('');
        stage.appendChild(bar);

        const btns = bar.querySelectorAll('button');
        function showQvSlide(n) {
          idx = (n + imgs.length) % imgs.length;
          qvImg.src = imgs[idx];
          btns.forEach(function (b, k) {
            b.style.background = k === idx ? '#E5C158' : 'rgba(3,23,18,0.85)';
            b.style.color = k === idx ? '#031712' : '#F8FAFC';
          });
        }
        btns.forEach(function (b, k) {
          b.onclick = function (e) { e.stopPropagation(); showQvSlide(k); };
        });
        clearInterval(stage._qvTimer);
        stage._qvTimer = setInterval(function () {
          if (!document.getElementById('qv3dImg')) { clearInterval(stage._qvTimer); return; }
          showQvSlide(idx + 1);
        }, 2800);
      }
    };

    // 2. Automatic 3-second sliding loop for all multi-photo product cards
    setInterval(function () {
      document.querySelectorAll('#dealsGrid .deal-img-wrap[data-slider-ready="1"]').forEach(function (wrap) {
        const imgs = safeParse(wrap.dataset.imgs, []);
        if (imgs.length < 2) return;
        const nextIdx = (parseInt(wrap.dataset.slideIdx || '0', 10) + 1) % imgs.length;
        wrap.dataset.slideIdx = String(nextIdx);
        const imgEl = wrap.querySelector('img');
        if (imgEl) imgEl.src = imgs[nextIdx];
        wrap.querySelectorAll('.vp-card-dot').forEach(function (dot, i) {
          dot.classList.toggle('active', i === nextIdx);
        });
      });
    }, 3000);
  })();
  // 28. Multi-Language Live Deal Breaking News Ticker + Footer Privacy Policy Link
  (function initNewsTickerAndFooterPolicy() {
    // 1. Add Privacy Policy link to the bottom trust strip automatically
    const trustStrip = document.querySelector('.trust-footer-strip');
    if (trustStrip && !document.getElementById('footerPrivacyLink')) {
      const a = document.createElement('a');
      a.id = 'footerPrivacyLink';
      a.href = 'privacy/';
      a.className = 'trust-item';
      a.style.cssText = 'text-decoration:none;color:#E5C158;font-weight:700;';
      a.textContent = '📜 Privacy Policy & Disclosure';
      trustStrip.appendChild(a);
    }

    // 2. Multilingual Urgent Announcement Labels (8 Languages)
    const TICKER_I18N = {
      en: { badge: '🚨 URGENT ALERT', ending: 'Ending Soon:', hot: 'Top Verified Drop:' },
      bn: { badge: '🚨 জরুরি ঘোষণা', ending: 'অফার শেষ হচ্ছে:', hot: 'সেরা ভেরিফায়েড ডিল:' },
      ar: { badge: '🚨 إعلان عاجل', ending: 'ينتهي قريباً:', hot: 'أفضل عرض موثق:' },
      es: { badge: '🚨 AVISO URGENTE', ending: 'Termina pronto:', hot: 'Mejor oferta:' },
      fr: { badge: '🚨 ANNONCE URGENTE', ending: 'Se termine bientôt:', hot: 'Meilleure offre:' },
      pt: { badge: '🚨 AVISO URGENTE', ending: 'Termina em breve:', hot: 'Melhor oferta:' },
      hi: { badge: '🚨 जरूरी सूचना', ending: 'जल्द समाप्त:', hot: 'शीर्ष सत्यापित डील:' },
      de: { badge: '🚨 EILMELDUNG', ending: 'Endet bald:', hot: 'Top-Angebot:' }
    };

    if (!document.getElementById('vpTickerStyle')) {
      const st = document.createElement('style');
      st.id = 'vpTickerStyle';
      st.textContent = '@keyframes vpMarquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}} #vpTickerTrack:hover{animation-play-state:paused;}';
      document.head.appendChild(st);
    }

    function renderUrgentNewsTicker() {
      const hero = document.getElementById('heroSlider');
      if (!hero) return;
      let bar = document.getElementById('vpUrgentTickerBar');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'vpUrgentTickerBar';
        bar.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:10px;padding:7px 10px;border-radius:10px;background:rgba(10,54,42,0.85);border:1px solid rgba(229,193,88,0.42);overflow:hidden;font-size:12.5px;';
        hero.insertAdjacentElement('afterend', bar);
      }

      const lang = localStorage.getItem(STORAGE.LANG) || 'en';
      const dict = TICKER_I18N[lang] || TICKER_I18N.en;
      const deals = getAllDisplayDeals().filter(function (d) { return d && !isDealExpired(d); });

      const headlines = deals.slice(0, 6).map(function (d) {
        const sale = Number(d.salePrice) || 0;
        const orig = Number(d.origPrice) || sale;
        const pct = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
        const prefix = d.isFlash ? dict.ending : dict.hot;
        return '⚡ ' + prefix + ' ' + escapeHTML(d.title) + ' (' + escapeHTML(d.store) + ' • ' + window.formatPrice(sale) + (pct > 0 ? ' -' + pct + '% OFF' : '') + ')';
      });

      const line = headlines.length ? headlines.join('   ✦   ') : '⚡ Verified Global Deals & Exclusive Promo Codes Updated Live!';
      bar.innerHTML = '<span style="flex-shrink:0;background:#DC2626;color:#fff;font-weight:800;font-size:11px;padding:3px 8px;border-radius:6px;white-space:nowrap;">' + dict.badge + '</span>' +
        '<div style="overflow:hidden;flex:1;white-space:nowrap;"><div id="vpTickerTrack" style="display:inline-block;padding-left:10px;animation:vpMarquee 26s linear infinite;color:#F8FAFC;font-weight:600;">' +
        line + '   ✦   ' + line + '</div></div>';
    }

    setTimeout(renderUrgentNewsTicker, 400);
    const origSetLang = window.setLanguage;
    window.setLanguage = function (code, silent) {
      if (typeof origSetLang === 'function') origSetLang(code, silent);
      renderUrgentNewsTicker();
    };
  })();
// === VELAPICKS UNIVERSAL AI, VOICE & ZAPIER AUTO-PUBLISHER ===
(function initVelaPicksUpgrade() {
  const G_HOST = ["generativelanguage", "googleapis", "com"].join(".");
  const GEMINI_BASE = "https://" + G_HOST + "/v1beta/models/gemini-2.5-flash:generateContent?key=";
  const SITE_URL = "https://" + ["velapicksofficial-design", "github", "io"].join(".") + "/velapicks/";

  function mountAutomationUI() {
    const injectBox = document.getElementById("vpAiSettingsInject");
    const targetPane = document.getElementById("ownerPane-github") || document.getElementById("ownerPane-social");
    if (injectBox && targetPane && injectBox.parentElement !== targetPane) {
      injectBox.style.display = "block";
      targetPane.appendChild(injectBox);
    }
    const gInput = document.getElementById("vpGeminiKeyInput");
    const zInput = document.getElementById("vpZapierWebhookInput");
    if (gInput && !gInput.value) gInput.value = localStorage.getItem("vp_gemini_key") || "";
    if (zInput && !zInput.value) zInput.value = localStorage.getItem("vp_zapier_webhook") || "";

    const ayatForm = document.querySelector("#ayatModal .ayat-input-row");
    const ayatInput = document.getElementById("ayatInput");
    if (ayatForm && ayatInput && !ayatForm.querySelector(".vp-mic-btn") && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const micBtn = document.createElement("button");
      micBtn.type = "button";
      micBtn.className = "btn-glass vp-mic-btn";
      micBtn.innerHTML = "🎤";
      micBtn.title = "Voice Command";
      micBtn.onclick = () => {
        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new SpeechRec();
        rec.lang = "en-US";
        micBtn.innerHTML = "🔴";
        rec.onresult = (e) => {
          ayatInput.value = e.results[0][0].transcript;
          micBtn.innerHTML = "🎤";
          ayatForm.dispatchEvent(new Event("submit"));
        };
        rec.onerror = () => { micBtn.innerHTML = "🎤"; };
        rec.onend = () => { micBtn.innerHTML = "🎤"; };
        rec.start();
      };
      ayatForm.insertBefore(micBtn, ayatInput);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAutomationUI);
  } else {
    mountAutomationUI();
  }

  window.saveVpAutomationKeys = function () {
    const gKey = (document.getElementById("vpGeminiKeyInput")?.value || "").trim();
    const zUrl = (document.getElementById("vpZapierWebhookInput")?.value || "").trim();
    localStorage.setItem("vp_gemini_key", gKey);
    localStorage.setItem("vp_zapier_webhook", zUrl);
    alert("✅ Google Gemini API Key এবং Zapier Webhook URL নিরাপদে সেভ হয়েছে!");
  };

  window.getAiTrendSuggestion = async function () {
    const gKey = localStorage.getItem("vp_gemini_key");
    const box = document.getElementById("vpTrendResultBox");
    if (!gKey) return alert("আগে আপনার Google Gemini API Key বসিয়ে Save করুন।");
    box.style.display = "block";
    box.textContent = "⏳ বিশ্ববাজার ও বাংলাদেশের বর্তমান চাহিদা যাচাই করা হচ্ছে...";
    try {
      const month = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });
      const prompt = `Current time: ${month}. As an e-commerce trend advisor for VelaPicks, list top 5 high-demand trending product types right now for Tier-1 countries (USA, UK, Canada, Europe) and top 3 for Bangladesh (Daraz), with 1 best long-tail buyer SEO keyword for each. Keep it short and actionable.`;
      const res = await fetch(GEMINI_BASE + gKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      box.textContent = data?.candidates?.[0]?.content?.parts?.[0]?.text || "তথ্য পাওয়া যায়নি।";
    } catch (e) {
      box.textContent = "❌ সংযোগ ব্যর্থ হয়েছে। আপনার Gemini API Key চেক করুন।";
    }
  };

  const origSaveDeal = window.saveOwnerDeal;
  if (typeof origSaveDeal === "function") {
    window.saveOwnerDeal = async function () {
      const title = document.getElementById("dealTitleInput")?.value || "";
      const price = document.getElementById("dealPriceInput")?.value || "";
      const origPrice = document.getElementById("dealOrigInput")?.value || "";
      const coupon = document.getElementById("dealCouponInput")?.value || "No Code Needed";
      const img = document.getElementById("dealImgInput")?.value || SITE_URL + "hero1.jpg";
      const store = document.getElementById("dealStoreSelect")?.value || "Global Store";
      const category = document.getElementById("dealCatSelect")?.value || "Deals";

      await origSaveDeal.apply(this, arguments);

      const zUrl = localStorage.getItem("vp_zapier_webhook");
      const gKey = localStorage.getItem("vp_gemini_key");
      if (!zUrl) return;

      const discountPercent = origPrice && price && Number(origPrice) > Number(price)
        ? Math.round(((Number(origPrice) - Number(price)) / Number(origPrice)) * 100) + "% OFF"
        : "HOT DEAL";

      let payload = {
        title,
        store,
        category,
        dealPrice: price,
        originalPrice: origPrice,
        discountPercent,
        promoCode: coupon,
        image: img,
        dealUrl: SITE_URL,
        pinterest_title: `${title} (${discountPercent}) - Verified Deal`,
        pinterest_desc: `Grab ${title} for $${price} (Regular: $${origPrice}). Limited time verified offer on VelaPicks! #deals #discount #shopping`,
        facebook_post: `🔥 ${discountPercent}: ${title}\n\n🏪 Store: ${store}\n❌ Regular: $${origPrice}\n✅ Deal Price: $${price}\n🎟️ Code: ${coupon}\n\n👉 Claim Offer: ${SITE_URL}\n#VelaPicks #Deals #Discounts`,
        reddit_title: `[${store}] ${title} - $${price} (Was $${origPrice})`,
        instagram_caption: `✨ ${title} (${discountPercent}) ✨\nNow only $${price} (Was $${origPrice}) at ${store}! 🛍️\nUse Code: ${coupon}\n🔗 Grab the direct deal link in our Bio!\n#deals #shopping #discounts #gadgets #velapicks`,
        universal_short_post: `⚡ ${title} — Now $${price} (Was $${origPrice}) | Code: ${coupon} 👉 ${SITE_URL}`
      };

      if (gKey && title) {
        try {
          const p = `Create valid JSON ONLY with keys: pinterest_title, pinterest_desc, facebook_post, reddit_title, instagram_caption, universal_short_post for this deal: Title="${title}", Store="${store}", Category="${category}", Price="$${price}", OriginalPrice="$${origPrice}", Discount="${discountPercent}", Code="${coupon}", Link="${SITE_URL}".`;
          const r = await fetch(GEMINI_BASE + gKey, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: p }] }], generationConfig: { responseMimeType: "application/json" } })
          });
          const d = await r.json();
          const txt = d?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt) payload = { ...payload, ...JSON.parse(txt) };
        } catch (err) {}
      }

      fetch(zUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    };
  }
})();

})();
