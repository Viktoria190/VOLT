// VOLT.UA Core Application Logic: Bilingual (UK/EN), Interactive Cart, Quick Demo & Page Rendering

const TRANSLATIONS = {
  uk: {
    nav_home: "Головна",
    nav_catalog: "Каталог",
    nav_demo: "Демо товару",
    nav_about: "Про нас і доставка",
    nav_contacts: "Контакти",
    cart_btn: "Кошик",
    hero_pill: "⚡ Шоурум у Києві • Доставка за 2 години",
    hero_title: "Технології майбутнього у світлому мінімалізмі",
    hero_subtitle: "Офіційні гаджети, смартфони, аудіо та розумний дім із гарантією 24 місяці. Тестуйте пристрої онлайн у режимі інтерактивної демонстрації або в нашому просторі в центрі Києва.",
    hero_cta_catalog: "Перейти до каталогу",
    hero_cta_demo: "Інтерактивне демо",
    stat_delivery: "Доставка по Києву",
    stat_delivery_val: "від 2 годин",
    stat_warranty: "Гарантія",
    stat_warranty_val: "24 місяці",
    stat_installment: "Оплата частинами",
    stat_installment_val: "0% до 12 міс.",
    ben_1_t: "Офіційна техніка",
    ben_1_d: "Лише сертифіковані гаджети з повною гарантією виробника.",
    ben_2_t: "Експрес-доставка Київ",
    ben_2_d: "Кур'єром по Києву в день замовлення або Новою Поштою по Україні.",
    ben_3_t: "Живий шоурум",
    ben_3_d: "Київ, вул. Велика Васильківська, 72 — тестуйте перед покупкою.",
    ben_4_t: "Trade-In обмін",
    ben_4_d: "Миттєва оцінка вашого старого гаджета зі знижкою до 40% на новий.",
    sec_hits_title: "Популярні гаджети",
    sec_hits_sub: "Відібрані бестселери з високим рейтингом покупців",
    sec_all_link: "Увесь каталог →",
    cat_all: "Усі товари",
    cat_smartphones: "Смартфони",
    cat_audio: "Аудіо",
    cat_wearables: "Смарт-годинники",
    cat_laptops: "Ноутбуки",
    cat_smarthome: "Розумний дім",
    cat_accessories: "Аксесуари",
    search_placeholder: "Пошук гаджетів...",
    sort_default: "За популярністю",
    sort_asc: "Від дешевших до дорожчих",
    sort_desc: "Від дорожчих до дешевших",
    in_stock: "В наявності • Київ",
    add_to_cart: "У кошик",
    quick_demo: "👁 Демо",
    demo_page_title: "Інтерактивна демонстрація пристрою",
    demo_page_sub: "Оберіть модель, колір корпусу та ракурс огляду перед замовленням",
    demo_select_product: "Оберіть пристрій для тесту:",
    demo_color_label: "Колір корпусу:",
    demo_angle_front: "Фронтальний вигляд",
    demo_angle_zoom: "Детальний зум 1.3x",
    demo_angle_tilt: "3D-нахил корпусу",
    demo_specs_title: "Технічні характеристики",
    cart_title: "Ваш кошик",
    cart_empty: "Кошик поки порожній. Оберіть гаджети з каталогу!",
    promo_placeholder: "Промокод (спробуйте VOLT10)",
    promo_apply: "ОК",
    cart_subtotal: "Сума товарів:",
    cart_discount: "Знижка (10%):",
    cart_total: "Разом до сплати:",
    checkout_btn: "Оформити замовлення",
    checkout_title: "Швидке оформлення замовлення",
    checkout_name: "Ваше ім'я та прізвище",
    checkout_phone: "Номер телефону",
    checkout_city: "Місто та спосіб доставки",
    checkout_confirm: "Підтвердити замовлення",
    order_success: "Дякуємо! Ваше замовлення прийнято. Менеджер із Києва зв'яжеться з вами за 5 хвилин.",
    toast_added: "Додано до кошика:",
    toast_promo: "Промокод VOLT10 активовано (-10%)!",
    toast_promo_err: "Невірний промокод. Спробуйте VOLT10",
    footer_desc: "Сучасний інтернет-магазин електроніки та гаджетів у Києві. Естетика технологій у кожній деталі.",
    footer_nav: "Навігація",
    footer_clients: "Клієнтам",
    footer_contacts: "Контакти (Київ)",
    footer_address: "м. Київ, вул. Велика Васильківська, 72",
    footer_hours: "Щодня: 09:00 – 21:00",
    footer_rights: "© 2026 VOLT.UA — Усі права захищено.",
    footer_dev: "Цей сайт розроблено Дзюбас Вікторією 2026 viktoriaofficial20.12.06@gmail.com"
  },
  en: {
    nav_home: "Home",
    nav_catalog: "Catalog",
    nav_demo: "Product Demo",
    nav_about: "About & Delivery",
    nav_contacts: "Contacts",
    cart_btn: "Cart",
    hero_pill: "⚡ Kyiv Showroom • 2-Hour Express Delivery",
    hero_title: "Future Tech in Bright Minimalist Aesthetic",
    hero_subtitle: "Official gadgets, smartphones, audio, and smart home devices with a 24-month warranty. Explore interactive product demos online or visit our showroom in central Kyiv.",
    hero_cta_catalog: "Browse Catalog",
    hero_cta_demo: "Interactive Demo",
    stat_delivery: "Kyiv Delivery",
    stat_delivery_val: "from 2 hours",
    stat_warranty: "Warranty",
    stat_warranty_val: "24 months",
    stat_installment: "Installments",
    stat_installment_val: "0% up to 12 mo",
    ben_1_t: "Official Devices",
    ben_1_d: "100% certified electronics backed by full manufacturer warranty.",
    ben_2_t: "Kyiv Express Courier",
    ben_2_d: "Same-day courier across Kyiv or nationwide Nova Poshta shipping.",
    ben_3_t: "Kyiv Flagship Space",
    ben_3_d: "72 Velyka Vasylkivska St, Kyiv — experience devices hands-on.",
    ben_4_t: "Instant Trade-In",
    ben_4_d: "Upgrade your current device with up to 40% instant value credit.",
    sec_hits_title: "Trending Gadgets",
    sec_hits_sub: "Curated bestsellers loved by our community",
    sec_all_link: "Full Catalog →",
    cat_all: "All Products",
    cat_smartphones: "Smartphones",
    cat_audio: "Audio",
    cat_wearables: "Smartwatches",
    cat_laptops: "Laptops",
    cat_smarthome: "Smart Home",
    cat_accessories: "Accessories",
    search_placeholder: "Search gadgets...",
    sort_default: "Featured",
    sort_asc: "Price: Low to High",
    sort_desc: "Price: High to Low",
    in_stock: "In Stock • Kyiv",
    add_to_cart: "Add to Cart",
    quick_demo: "👁 Demo",
    demo_page_title: "Interactive Product Demonstration",
    demo_page_sub: "Inspect finish colors, angles, and full technical specs before buying",
    demo_select_product: "Select a device to inspect:",
    demo_color_label: "Finish Color:",
    demo_angle_front: "Front View",
    demo_angle_zoom: "Macro Zoom 1.3x",
    demo_angle_tilt: "3D Tilt Angle",
    demo_specs_title: "Technical Specifications",
    cart_title: "Shopping Cart",
    cart_empty: "Your cart is empty. Explore our catalog to add gadgets!",
    promo_placeholder: "Promo code (try VOLT10)",
    promo_apply: "Apply",
    cart_subtotal: "Subtotal:",
    cart_discount: "Discount (10%):",
    cart_total: "Total:",
    checkout_btn: "Proceed to Checkout",
    checkout_title: "Express Checkout",
    checkout_name: "Full Name",
    checkout_phone: "Phone Number",
    checkout_city: "City & Delivery Method",
    checkout_confirm: "Confirm Order",
    order_success: "Thank you! Your order is confirmed. Our Kyiv manager will call you within 5 minutes.",
    toast_added: "Added to cart:",
    toast_promo: "Promo code VOLT10 applied (-10%)!",
    toast_promo_err: "Invalid code. Try VOLT10",
    footer_desc: "Modern electronics and gadgets store in Kyiv. Technological aesthetics in every detail.",
    footer_nav: "Navigation",
    footer_clients: "Customer Care",
    footer_contacts: "Contacts (Kyiv)",
    footer_address: "72 Velyka Vasylkivska St, Kyiv, Ukraine",
    footer_hours: "Daily: 09:00 – 21:00",
    footer_rights: "© 2026 VOLT.UA — All rights reserved.",
    footer_dev: "Цей сайт розроблено Дзюбас Вікторією 2026 viktoriaofficial20.12.06@gmail.com"
  }
};

// State
let currentLang = localStorage.getItem("volt_lang") || "uk";
let cart = JSON.parse(localStorage.getItem("volt_cart") || "[]");
let promoApplied = localStorage.getItem("volt_promo") === "true";

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.uk[key] || key;
}

function formatPrice(uah) {
  return uah.toLocaleString("uk-UA") + " ₴";
}

function showToast(message) {
  let toast = document.getElementById("volt-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "volt-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// Language Switcher
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("volt_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.placeholder = t(key);
  });

  // Re-render dynamic blocks if present on page
  if (typeof renderHomeFeatured === "function" && document.getElementById("featured-products")) {
    renderHomeFeatured();
  }
  if (typeof renderCatalog === "function" && document.getElementById("catalog-grid")) {
    renderCatalog();
  }
  if (typeof renderDemoPage === "function" && document.getElementById("demo-container")) {
    renderDemoPage();
  }
  renderCart();
}

// Cart Management
function saveCart() {
  localStorage.setItem("volt_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = totalQty;
  });
}

function addToCart(productId, colorIndex = 0) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const key = `${productId}_${colorIndex}`;
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      colorIndex,
      qty: 1
    });
  }
  saveCart();
  showToast(`${t("toast_added")} ${product.name[currentLang]}`);
}

function changeQty(key, delta) {
  const idx = cart.findIndex(item => item.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
}

function applyPromo() {
  const input = document.getElementById("promo-input");
  if (!input) return;
  if (input.value.trim().toUpperCase() === "VOLT10") {
    promoApplied = true;
    localStorage.setItem("volt_promo", "true");
    showToast(t("toast_promo"));
    renderCart();
  } else {
    showToast(t("toast_promo_err"));
  }
}

function openCart() {
  document.getElementById("global-overlay")?.classList.add("open");
  document.getElementById("cart-drawer")?.classList.add("open");
}

function closeAllModals() {
  document.getElementById("global-overlay")?.classList.remove("open");
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("quick-demo-modal")?.classList.remove("open");
  document.getElementById("checkout-modal")?.classList.remove("open");
}

function renderCart() {
  const listEl = document.getElementById("cart-items-list");
  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);margin-top:40px;">${t("cart_empty")}</p>`;
  } else {
    listEl.innerHTML = cart.map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return "";
      const colorObj = p.colors[item.colorIndex] || p.colors[0];
      const colorName = currentLang === "uk" ? colorObj.nameUk : colorObj.nameEn;
      return `
        <div class="cart-item">
          <div class="cart-item-icon">${p.icon}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${p.name[currentLang]}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:4px;">${colorName}</div>
            <div class="cart-item-price">${formatPrice(p.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty('${item.key}', -1)">−</button>
            <span style="font-size:0.85rem;font-weight:600;">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
          </div>
        </div>
      `;
    }).join("");
  }

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const subEl = document.getElementById("cart-subtotal-val");
  const discRow = document.getElementById("cart-discount-row");
  const discEl = document.getElementById("cart-discount-val");
  const totEl = document.getElementById("cart-total-val");

  if (subEl) subEl.textContent = formatPrice(subtotal);
  if (discRow) discRow.style.display = promoApplied && subtotal > 0 ? "flex" : "none";
  if (discEl) discEl.textContent = `-${formatPrice(discount)}`;
  if (totEl) totEl.textContent = formatPrice(total);
}

// Product Card Template
function createProductCardHTML(p) {
  const badgeText = p.badge[currentLang];
  const catLabel = t("cat_" + p.category);
  return `
    <article class="product-card">
      <span class="product-badge ${p.badge.type}">${badgeText}</span>
      <div class="product-thumb" onclick="openQuickDemo('${p.id}')">
        <span>${p.icon}</span>
        <button type="button" class="quick-demo-btn" onclick="event.stopPropagation(); openQuickDemo('${p.id}')">${t("quick_demo")}</button>
      </div>
      <div class="product-cat">${catLabel}</div>
      <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name[currentLang]}</a></h3>
      <p class="product-desc">${p.shortDesc[currentLang]}</p>
      <div class="product-footer">
        <div class="product-price">
          ${formatPrice(p.price)}
          <small>${t("in_stock")}</small>
        </div>
        <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${p.id}', 0)">
          + ${t("add_to_cart")}
        </button>
      </div>
    </article>
  `;
}

// Quick Demo Modal
function openQuickDemo(productId) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;
  const modalBody = document.getElementById("quick-demo-body");
  if (!modalBody) return;

  const specsHTML = p.specs[currentLang].map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join("");
  const swatchesHTML = p.colors.map((c, idx) => `
    <button type="button" class="swatch ${idx === 0 ? 'active' : ''}" style="background:${c.hex}"
      title="${currentLang === 'uk' ? c.nameUk : c.nameEn}"
      onclick="selectModalColor(this, '${c.bg}', '${currentLang === 'uk' ? c.nameUk : c.nameEn}')"></button>
  `).join("");

  modalBody.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <span class="product-cat">${t("cat_" + p.category)}</span>
      <button class="close-btn" onclick="closeAllModals()">✕</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:24px;align-items:center;">
      <div id="modal-demo-stage" class="demo-stage" style="min-height:240px;background:${p.colors[0].bg}">
        <div id="modal-demo-icon" class="demo-stage-icon" style="font-size:5.5rem;">${p.icon}</div>
        <div class="demo-angles">
          <button type="button" class="angle-btn active" onclick="setStageTransform('modal-demo-icon', 'scale(1) rotate(0deg)', this)">1x</button>
          <button type="button" class="angle-btn" onclick="setStageTransform('modal-demo-icon', 'scale(1.25) rotate(0deg)', this)">Zoom</button>
          <button type="button" class="angle-btn" onclick="setStageTransform('modal-demo-icon', 'scale(1.1) rotate(-12deg)', this)">3D</button>
        </div>
      </div>
      <div>
        <h3 style="font-size:1.35rem;margin-bottom:8px;">${p.name[currentLang]}</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">${p.fullDesc[currentLang]}</p>
        <div style="font-size:0.82rem;font-weight:600;">${t("demo_color_label")} <span id="modal-color-name">${currentLang === 'uk' ? p.colors[0].nameUk : p.colors[0].nameEn}</span></div>
        <div class="color-swatches">${swatchesHTML}</div>
        <table class="specs-table">${specsHTML}</table>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:20px;gap:12px;">
          <strong style="font-size:1.3rem;">${formatPrice(p.price)}</strong>
          <div style="display:flex;gap:8px;">
            <a href="product.html?id=${p.id}" class="btn btn-secondary btn-sm">360° Page</a>
            <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${p.id}', 0); closeAllModals();">${t("add_to_cart")}</button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("global-overlay")?.classList.add("open");
  document.getElementById("quick-demo-modal")?.classList.add("open");
}

function selectModalColor(btn, bg, name) {
  btn.parentElement.querySelectorAll(".swatch").forEach(s => s.classList.remove("active"));
  btn.classList.add("active");
  const stage = document.getElementById("modal-demo-stage");
  const label = document.getElementById("modal-color-name");
  if (stage) stage.style.background = bg;
  if (label) label.textContent = name;
}

function setStageTransform(iconId, transformVal, btn) {
  const icon = document.getElementById(iconId);
  if (icon) icon.style.transform = transformVal;
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll(".angle-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
}

// Home Page Featured
function renderHomeFeatured() {
  const container = document.getElementById("featured-products");
  if (!container) return;
  container.innerHTML = PRODUCTS.slice(0, 4).map(createProductCardHTML).join("");
}

// Catalog Page Filtering & Sorting
let activeCategory = "all";
function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const searchVal = (document.getElementById("catalog-search")?.value || "").toLowerCase().trim();
  const sortVal = document.getElementById("catalog-sort")?.value || "default";

  let filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchText = !searchVal ||
      p.name.uk.toLowerCase().includes(searchVal) ||
      p.name.en.toLowerCase().includes(searchVal) ||
      p.shortDesc.uk.toLowerCase().includes(searchVal) ||
      p.shortDesc.en.toLowerCase().includes(searchVal);
    return matchCat && matchText;
  });

  if (sortVal === "asc") filtered.sort((a, b) => a.price - b.price);
  if (sortVal === "desc") filtered.sort((a, b) => b.price - a.price);

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

function setCategoryFilter(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderCatalog();
}

// Interactive Product Demo Page (product.html)
let selectedDemoId = new URLSearchParams(window.location.search).get("id") || PRODUCTS[0].id;
let selectedDemoColor = 0;

function renderDemoPage() {
  const container = document.getElementById("demo-container");
  if (!container) return;

  const p = PRODUCTS.find(item => item.id === selectedDemoId) || PRODUCTS[0];
  const colorObj = p.colors[selectedDemoColor] || p.colors[0];

  const selectorBtns = PRODUCTS.map(item => `
    <button type="button" class="filter-pill ${item.id === p.id ? 'active' : ''}"
      onclick="selectedDemoId='${item.id}'; selectedDemoColor=0; renderDemoPage();">
      ${item.icon} ${item.name[currentLang]}
    </button>
  `).join("");

  const swatches = p.colors.map((c, idx) => `
    <button type="button" class="swatch ${idx === selectedDemoColor ? 'active' : ''}"
      style="background:${c.hex}"
      title="${currentLang === 'uk' ? c.nameUk : c.nameEn}"
      onclick="selectedDemoColor=${idx}; renderDemoPage();"></button>
  `).join("");

  const specsRows = p.specs[currentLang].map(row => `
    <tr><td>${row[0]}</td><td>${row[1]}</td></tr>
  `).join("");

  container.innerHTML = `
    <div style="margin-bottom:24px;">
      <div style="font-size:0.85rem;font-weight:600;color:var(--text-muted);margin-bottom:10px;">${t("demo_select_product")}</div>
      <div class="filter-pills">${selectorBtns}</div>
    </div>

    <div class="demo-layout">
      <div class="demo-stage" style="background:${colorObj.bg};">
        <span class="product-badge ${p.badge.type}" style="top:20px;left:20px;">${p.badge[currentLang]}</span>
        <div id="main-demo-icon" class="demo-stage-icon">${p.icon}</div>
        <div class="demo-angles">
          <button type="button" class="angle-btn active" onclick="setStageTransform('main-demo-icon', 'scale(1) rotate(0deg)', this)">${t("demo_angle_front")}</button>
          <button type="button" class="angle-btn" onclick="setStageTransform('main-demo-icon', 'scale(1.28) rotate(0deg)', this)">${t("demo_angle_zoom")}</button>
          <button type="button" class="angle-btn" onclick="setStageTransform('main-demo-icon', 'scale(1.12) rotate(-14deg)', this)">${t("demo_angle_tilt")}</button>
        </div>
      </div>

      <div>
        <div class="product-cat">${t("cat_" + p.category)}</div>
        <h2 style="font-size:1.85rem;margin-bottom:10px;">${p.name[currentLang]}</h2>
        <p style="color:var(--text-muted);margin-bottom:18px;">${p.fullDesc[currentLang]}</p>

        <div style="font-size:0.9rem;font-weight:600;">
          ${t("demo_color_label")} <span style="color:var(--accent);">${currentLang === 'uk' ? colorObj.nameUk : colorObj.nameEn}</span>
        </div>
        <div class="color-swatches">${swatches}</div>

        <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px;padding:16px;background:var(--bg-subtle);border-radius:var(--radius-sm);">
          <div>
            <div style="font-size:1.6rem;font-weight:800;">${formatPrice(p.price)}</div>
            <div style="font-size:0.8rem;color:var(--mint);font-weight:600;">${t("in_stock")}</div>
          </div>
          <button type="button" class="btn btn-primary" style="margin-left:auto;" onclick="addToCart('${p.id}', ${selectedDemoColor})">
            + ${t("add_to_cart")}
          </button>
        </div>

        <h4 style="font-size:1rem;margin-bottom:6px;">${t("demo_specs_title")}</h4>
        <table class="specs-table">${specsRows}</table>
      </div>
    </div>
  `;
}

// Checkout Handling
function openCheckout() {
  if (cart.length === 0) return;
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("checkout-modal")?.classList.add("open");
}

function submitCheckout(e) {
  e.preventDefault();
  cart = [];
  promoApplied = false;
  localStorage.removeItem("volt_promo");
  saveCart();
  closeAllModals();
  showToast(t("order_success"));
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  setLanguage(currentLang);

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});
