const PRODUCTS = [
  {
    id: "water-19l",
    name: "19 л Савтай Цэвэр Ус",
    category: "19l",
    badge: "Гэр ба Оффис",
    price: 7500,
    desc: "Дахин ашиглах зориулалттай бат бөх савлагаатай гүн шүүсэн цэвэр ус. Буцаалтын савтай хүргэлт."
  },
  {
    id: "water-500ml",
    name: "0.5 л Савтай Цэвэр Ус (12 ш)",
    category: "bottled",
    badge: "12 ширхэгтэй багц",
    price: 9600,
    desc: "Ажил, сургууль, аялалд авч явахад эвтэйхэн 500 мл-ийн 12 ширхэг савласан цэвэр ус."
  },
  {
    id: "water-1500ml",
    name: "1.5 л Савтай Эрдэст Ус (6 ш)",
    category: "bundle",
    badge: "6 ширхэгтэй багц",
    price: 10800,
    desc: "Өдөр тутмын хэрэглээний тэнцвэртэй эрдэст ус. Гэр бүлийн хэрэглээнд тохиромжтой 6 савтай багц."
  },
  {
    id: "water-alkaline",
    name: "Шүлтлэг Ус pH 8.5 (6 × 1 л)",
    category: "alkaline",
    badge: "pH 8.5 Шүлтлэг",
    price: 15000,
    desc: "Зөөлөн амттай, pH 8.5 түвшний шүлтлэг ус. Дасгал хөдөлгөөн болон идэвхтэй өдрийн хэрэглээнд."
  },
  {
    id: "water-glass",
    name: "Шилэн Савтай Цэвэр Ус (6 × 0.75 л)",
    category: "bottled",
    badge: "Шилэн савлагаа",
    price: 19800,
    desc: "Уулзалт, хүлээн авалт болон ширээний хэрэглээнд зориулсан цэвэр шилэн савтай ус."
  },
  {
    id: "water-sport",
    name: "Спорт Таглаатай Савтай Ус (8 × 0.75 л)",
    category: "bundle",
    badge: "Спорт таглаа",
    price: 14400,
    desc: "Нэг гараар онгойлгох спорт таглаатай, шигтээ савлагаатай 8 ширхэг ундны усны багц."
  }
];

const DISTRICT_FEES = {
  "Сүхбаатар": 3000,
  "Чингэлтэй": 3000,
  "Баянгол": 3500,
  "Баянзүрх": 4000,
  "Хан-Уул": 4000,
  "Сонгинохайрхан": 4500
};

const TIGHT_PACKING_REASONS = [
  {
    step: "01",
    title: "Тээвэрлэлтийн тогтвортой байдал",
    desc: "Савнуудыг хооронд нь зай завсаргүй нягт шигтээж савласнаар ачааны машинд ганхаж мөргөлдөх, таг мултрах эрсдэлийг эрс бууруулна."
  },
  {
    step: "02",
    title: "Хүргэлт ба агуулахын оновчтой зай",
    desc: "Нэг куб метр талбайд орох усны тоог нэмэгдүүлж, Улаанбаатарын дүүргүүдийн хүргэлтийн зардлыг боломжит доод түвшинд барина."
  },
  {
    step: "03",
    title: "Тоос шороо ба гаднын нөлөөнөөс хамгаалалт",
    desc: "Нягт багцалсан боодол нь хадгалалт болон тээвэрлэлтийн явцад савны гадаргууг бохирдохоос давхар хамгаална."
  },
  {
    step: "04",
    title: "Гэр, оффист тоолох ба хадгалахад хялбар",
    desc: "6, 8, 12 ширхэгээр тогтмол нягт савласан тул үлдэгдэл тоолох, тавиур эсвэл булангийн зайд зэрэгцүүлэн өрөхөд эмх цэгцтэй."
  }
];

// ---- Савлагааны SVG зургууд (нэр, тоо, хэлбэртэй нь таарсан) ----
function bottleSvgShape({ x, y, w, h, type, fill, stroke, capColor, labelText, labelColor, dim }) {
  const cx = x + w / 2;
  const capH = type === "sport" ? 11 : 7;
  const capW = type === "sport" ? w * 0.5 : w * 0.36;
  const neckW = w * (type === "glass" ? 0.26 : 0.32);
  const neckH = type === "glass" ? h * 0.26 : type === "sport" ? 5 : 7;
  const shoulder = type === "glass" ? h * 0.13 : h * 0.1;
  const top = y + capH;
  const nb = top + neckH; // neck bottom
  const sb = nb + shoulder; // shoulder bottom
  const bottom = y + h;
  const r = 5;
  const body =
    `M${cx - neckW / 2} ${top} V${nb} Q${x} ${nb} ${x} ${sb} V${bottom - r} Q${x} ${bottom} ${x + r} ${bottom} ` +
    `H${x + w - r} Q${x + w} ${bottom} ${x + w} ${bottom - r} V${sb} Q${x + w} ${nb} ${cx + neckW / 2} ${nb} V${top} Z`;
  const labelY = sb + (bottom - sb) * 0.3;
  const labelH = (bottom - sb) * 0.38;
  const sportCap =
    type === "sport"
      ? `<rect x="${cx - capW / 2}" y="${y}" width="${capW}" height="${capH}" rx="2.5" fill="${capColor}"/>
         <rect x="${cx - capW / 2 + 2}" y="${y + 2}" width="${capW - 4}" height="2" rx="1" fill="#ffffff" opacity="0.55"/>`
      : `<rect x="${cx - capW / 2}" y="${y}" width="${capW}" height="${capH}" rx="2" fill="${capColor}"/>`;
  const water = type === "glass" ? "#e2f1f5" : fill;
  return `<g opacity="${dim ? 0.8 : 1}">
    <path d="${body}" fill="${water}" stroke="${stroke}" stroke-width="1.5"/>
    <path d="M${x + 3.5} ${sb + 4} V${bottom - 8}" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7" fill="none"/>
    <rect x="${x + 1}" y="${labelY}" width="${w - 2}" height="${labelH}" fill="#ffffff"/>
    <rect x="${x + 1}" y="${labelY}" width="${w - 2}" height="2.5" fill="${labelColor}"/>
    ${type === "glass"
      ? `<text x="${cx}" y="${labelY + labelH / 2 - 0.5}" text-anchor="middle" font-size="5.2" font-weight="800" fill="${labelColor}">ТУНГАЛАГ</text>
         <text x="${cx}" y="${labelY + labelH / 2 + 6.5}" text-anchor="middle" font-size="5.2" font-weight="800" fill="${labelColor}">УС · ${labelText}</text>`
      : `<text x="${cx}" y="${labelY + labelH / 2 + 4}" text-anchor="middle" font-size="${w < 26 ? 6 : 7.5}" font-weight="800" fill="${labelColor}">${labelText}</text>`}
    ${sportCap}
  </g>`;
}

function bottlePackSvg(c) {
  const spacing = c.w + c.gap;
  const off = spacing / 2;
  const totalW = c.cols * spacing - c.gap + off;
  const startFront = (240 - totalW) / 2;
  const startBack = startFront + off;
  const frontY = 146 - c.h;
  const backY = Math.max(4, frontY - c.depth);
  const make = (start, y, dim) =>
    Array.from({ length: c.cols }, (_, i) =>
      bottleSvgShape({ ...c, x: start + i * spacing, y, dim })
    ).join("");
  return `<svg viewBox="0 0 240 180" width="210" height="155" role="img" aria-label="${c.aria}">
    ${make(startBack, backY, true)}
    ${make(startFront, frontY, false)}
    <rect x="${startFront - 6}" y="${frontY + c.h - 14}" width="${totalW + 12}" height="18" rx="6" fill="${c.wrap}" opacity="0.22"/>
    <rect x="12" y="150" width="216" height="26" rx="8" fill="${c.banner}"/>
    <text x="120" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${c.bannerText}</text>
  </svg>`;
}

function getPackagingSvg(id) {
  switch (id) {
    case "water-19l":
      return `<svg viewBox="0 0 220 180" width="180" height="150" role="img" aria-label="19 литрийн савтай цэвэр ус">
        <rect x="90" y="8" width="40" height="14" rx="4" fill="#0284c7"/>
        <rect x="95" y="22" width="30" height="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <path d="M88 32 H132 Q158 42 158 70 V152 C158 160 152 166 144 166 H76 C68 166 62 160 62 152 V70 Q62 42 88 32 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <path d="M66 82 H154 V152 C154 157 150 162 144 162 H76 C70 162 66 157 66 152 Z" fill="#38bdf8" opacity="0.55"/>
        <path d="M62 72 H154" stroke="#0284c7" stroke-width="1.5" opacity="0.5"/>
        <path d="M62 128 H154" stroke="#0284c7" stroke-width="1.5" opacity="0.5"/>
        <path d="M158 62 Q184 62 184 84 Q184 106 158 106" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
        <rect x="76" y="90" width="68" height="32" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="110" y="104" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0369a1">ТУНГАЛАГ УС</text>
        <text x="110" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">19 ЛИТР</text>
      </svg>`;
    case "water-500ml":
      return bottlePackSvg({
        aria: "0.5 литрийн 12 ширхэгтэй савласан ус",
        cols: 6, w: 22, gap: 8, h: 64, depth: 26, type: "pet",
        fill: "#bae6fd", stroke: "#0284c7", capColor: "#0284c7", labelColor: "#0369a1",
        labelText: "0.5л", wrap: "#0284c7", banner: "#0284c7", bannerText: "0.5 л × 12 ШИРХЭГ"
      });
    case "water-1500ml":
      return bottlePackSvg({
        aria: "1.5 литрийн 6 ширхэгтэй эрдэст ус",
        cols: 3, w: 38, gap: 18, h: 92, depth: 30, type: "pet",
        fill: "#7dd3fc", stroke: "#0369a1", capColor: "#0369a1", labelColor: "#0369a1",
        labelText: "1.5л", wrap: "#0369a1", banner: "#0369a1", bannerText: "1.5 л × 6 · ЭРДЭСТ УС"
      });
    case "water-alkaline":
      return bottlePackSvg({
        aria: "Шүлтлэг ус pH 8.5",
        cols: 3, w: 34, gap: 22, h: 88, depth: 30, type: "pet",
        fill: "#a5f3fc", stroke: "#0891b2", capColor: "#0e7490", labelColor: "#0e7490",
        labelText: "pH 8.5", wrap: "#0e7490", banner: "#0e7490", bannerText: "ШҮЛТЛЭГ pH 8.5 · 6 × 1 л"
      });
    case "water-glass":
      return bottlePackSvg({
        aria: "Шилэн савтай цэвэр ус",
        cols: 3, w: 30, gap: 26, h: 96, depth: 30, type: "glass",
        fill: "#e2f1f5", stroke: "#334155", capColor: "#334155", labelColor: "#1e293b",
        labelText: "0.75л", wrap: "#334155", banner: "#1e293b", bannerText: "ШИЛЭН САВ · 6 × 0.75 л"
      });
    default:
      return bottlePackSvg({
        aria: "Спорт таглаатай савтай ус",
        cols: 4, w: 28, gap: 14, h: 90, depth: 30, type: "sport",
        fill: "#7dd3fc", stroke: "#0284c7", capColor: "#f97316", labelColor: "#0369a1",
        labelText: "0.75л", wrap: "#0284c7", banner: "#0284c7", bannerText: "СПОРТ ТАГЛАА · 8 × 0.75 л"
      });
  }
}

// Бодит гэрэл зургууд (images/ хавтас). Зураггүй бүтээгдэхүүн SVG-ээр харагдана.
const PRODUCT_PHOTOS = {
  "water-19l": "images/water-19l.png",
  "water-glass": "images/water-glass.png",
  "water-500ml": "images/water-500ml.png",
  "water-1500ml": "images/water-1500ml.png",
  "water-alkaline": "images/water-alkaline.png",
  "water-sport": "images/water-sport.png"
};

const customImages = {};
window.setProductImage = function (productId, imageUrl) {
  customImages[productId] = imageUrl;
  renderProducts(currentCategory);
};

let currentCategory = "all";
let cart = [];

// Theme toggle
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  if (theme === "dark") {
    htmlEl.classList.add("dark");
    if (themeIcon) themeIcon.textContent = "☀️";
  } else {
    htmlEl.classList.remove("dark");
    if (themeIcon) themeIcon.textContent = "🌙";
  }
  localStorage.setItem("tungalagTheme", theme);
}

const savedTheme = localStorage.getItem("tungalagTheme") || "light";
applyTheme(savedTheme);

themeToggleBtn?.addEventListener("click", () => {
  const next = htmlEl.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
});

// Hero visual
const heroArtBox = document.getElementById("heroArtBox");
if (heroArtBox) {
  heroArtBox.innerHTML = `<img src="${PRODUCT_PHOTOS["water-19l"]}" alt="19 литрийн савтай цэвэр ус" style="max-height:200px;max-width:100%;object-fit:contain;" />`;
}

// Render packing reasons
const reasonsGrid = document.getElementById("packingReasonsGrid");
if (reasonsGrid) {
  reasonsGrid.innerHTML = TIGHT_PACKING_REASONS.map(
    (item) => `
      <article class="info-card">
        <span class="step-badge">${item.step}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
  ).join("");
}

// Render products
const productGrid = document.getElementById("productGrid");

function renderProducts(category = "all") {
  if (!productGrid) return;
  const filtered = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  productGrid.innerHTML = filtered
    .map((p) => {
      const imgSrc = customImages[p.id] || PRODUCT_PHOTOS[p.id];
      const mediaHtml = imgSrc
        ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" style="max-height:100%;max-width:100%;object-fit:contain;" />`
        : getPackagingSvg(p.id);

      return `
        <article class="product-card" data-id="${p.id}">
          <div>
            <div class="product-card__media">${mediaHtml}</div>
            <span class="product-card__badge">${p.badge}</span>
            <h3 class="product-card__title">${p.name}</h3>
            <p class="product-card__desc">${p.desc}</p>
          </div>
          <div class="product-card__footer">
            <span class="product-card__price">${p.price.toLocaleString()}₮</span>
            <button type="button" class="btn btn--primary" onclick="addToCart('${p.id}')">Сагсанд нэмэх</button>
          </div>
        </article>
      `;
    })
    .join("");
}

document.querySelectorAll(".filter-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    currentCategory = btn.dataset.category || "all";
    renderProducts(currentCategory);
  });
});

renderProducts("all");

// Cart & District Delivery & QPay
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const subtotalEl = document.getElementById("cartSubtotal");
const deliveryFeeEl = document.getElementById("cartDeliveryFee");
const grandTotalEl = document.getElementById("cartGrandTotal");
const districtSelect = document.getElementById("deliveryDistrict");
const timeSlotSelect = document.getElementById("deliveryTimeSlot");
const qpayStartBtn = document.getElementById("qpayStartBtn");
const qpayPanel = document.getElementById("qpayPanel");
const qpayInvoiceId = document.getElementById("qpayInvoiceId");
const qpayStatusBadge = document.getElementById("qpayStatusBadge");
const qpayQrGrid = document.getElementById("qpayQrGrid");
const qpayWalletSelect = document.getElementById("qpayWalletSelect");
const qpayVerifyBtn = document.getElementById("qpayVerifyBtn");
const qpayResetBtn = document.getElementById("qpayResetBtn");

function openCart() {
  drawerBackdrop?.classList.add("is-open");
  cartDrawer?.classList.add("is-open");
}

function closeCart() {
  drawerBackdrop?.classList.remove("is-open");
  cartDrawer?.classList.remove("is-open");
}

openCartBtn?.addEventListener("click", openCart);
closeCartBtn?.addEventListener("click", closeCart);
drawerBackdrop?.addEventListener("click", closeCart);

window.addToCart = function (productId) {
  const prod = PRODUCTS.find((item) => item.id === productId);
  if (!prod) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...prod, qty: 1 });
  }
  updateCartUI();
  openCart();
};

window.changeQty = function (productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCartUI();
};

function getTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const district = districtSelect?.value || "Сүхбаатар";
  const deliveryFee = cart.length === 0 ? 0 : (DISTRICT_FEES[district] ?? 3500);
  return { subtotal, deliveryFee, grandTotal: subtotal + deliveryFee };
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) cartCountEl.textContent = String(totalQty);

  if (cartItemsEl) {
    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p style="color:var(--muted);font-size:0.875rem;text-align:center;padding:2rem 0;">Сагс одоогоор хоосон байна. Бүтээгдэхүүнээс сонгон нэмнэ үү.</p>`;
    } else {
      cartItemsEl.innerHTML = cart
        .map(
          (item) => `
            <div class="cart-item">
              <div>
                <div style="font-weight:700;font-size:0.875rem;">${item.name}</div>
                <div style="color:var(--muted);font-size:0.75rem;">${item.price.toLocaleString()}₮ × ${item.qty}</div>
              </div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
                <span style="min-width:18px;text-align:center;font-weight:700;font-size:0.875rem;">${item.qty}</span>
                <button type="button" class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
              </div>
            </div>
          `
        )
        .join("");
    }
  }

  const { subtotal, deliveryFee, grandTotal } = getTotals();
  if (subtotalEl) subtotalEl.textContent = `${subtotal.toLocaleString()}₮`;
  if (deliveryFeeEl) deliveryFeeEl.textContent = `${deliveryFee.toLocaleString()}₮`;
  if (grandTotalEl) grandTotalEl.textContent = `${grandTotal.toLocaleString()}₮`;
}

districtSelect?.addEventListener("change", updateCartUI);

function renderMockQrMatrix(seedText) {
  if (!qpayQrGrid) return;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  qpayQrGrid.innerHTML = "";
  for (let i = 0; i < 49; i++) {
    const bit = ((hash >>> (i % 31)) ^ (i * 13)) & 1;
    const cell = document.createElement("span");
    cell.className = "qr-cell";
    cell.style.backgroundColor = bit ? "#0f172a" : "#f1f5f9";
    qpayQrGrid.appendChild(cell);
  }
}

function openQpayInvoice(totalAmountMnt) {
  if (!qpayPanel) return;
  const invoiceCode = `QP-TNG-${Date.now().toString().slice(-6)}`;
  const slot = timeSlotSelect?.value || "09:00–12:00";
  const district = districtSelect?.value || "Сүхбаатар";

  qpayPanel.style.display = "block";
  if (qpayInvoiceId) {
    qpayInvoiceId.textContent = `Нэхэмжлэх: ${invoiceCode} · ${district} (${slot}) · ${totalAmountMnt.toLocaleString()}₮`;
  }
  if (qpayStatusBadge) {
    qpayStatusBadge.textContent = "Хүлээгдэж буй (Туршилт)";
    qpayStatusBadge.style.backgroundColor = "#fef3c7";
    qpayStatusBadge.style.color = "#92400e";
  }
  renderMockQrMatrix(`${invoiceCode}:${totalAmountMnt}:${qpayWalletSelect?.value || "khan"}`);
}

qpayStartBtn?.addEventListener("click", () => {
  const { grandTotal } = getTotals();
  if (cart.length === 0 || grandTotal <= 0) {
    alert("Эхлээд сагсанд усны бүтээгдэхүүн нэмнэ үү.");
    return;
  }
  openQpayInvoice(grandTotal);
});

qpayWalletSelect?.addEventListener("change", () => {
  const { grandTotal } = getTotals();
  renderMockQrMatrix(`WALLET:${qpayWalletSelect.value}:${grandTotal}`);
});

qpayVerifyBtn?.addEventListener("click", () => {
  if (!qpayStatusBadge) return;
  qpayStatusBadge.textContent = "Туршилтын төлөв баталгаажсан";
  qpayStatusBadge.style.backgroundColor = "#dcfce7";
  qpayStatusBadge.style.color = "#166534";
});

qpayResetBtn?.addEventListener("click", () => {
  if (qpayPanel) qpayPanel.style.display = "none";
});

// =========================================================================
// User Registration, Login & Auth-Protected Feedback System (index.html)
// =========================================================================
const USERS_DB_KEY = "tungalagUsersDbV1";
const CURRENT_USER_KEY = "tungalagCurrentUserV1";
const FEEDBACKS_KEY = "tungalagUserFeedbacksV1";

const guestAuthActions = document.getElementById("guestAuthActions");
const loggedUserActions = document.getElementById("loggedUserActions");
const headerUserBadge = document.getElementById("headerUserBadge");
const userLogoutBtn = document.getElementById("userLogoutBtn");

const openLoginModalBtn = document.getElementById("openLoginModalBtn");
const openRegisterModalBtn = document.getElementById("openRegisterModalBtn");
const lockedLoginBtn = document.getElementById("lockedLoginBtn");
const lockedRegisterBtn = document.getElementById("lockedRegisterBtn");

const authModalBackdrop = document.getElementById("authModalBackdrop");
const userAuthModal = document.getElementById("userAuthModal");
const closeAuthModalBtn = document.getElementById("closeAuthModalBtn");
const tabLoginBtn = document.getElementById("tabLoginBtn");
const tabRegisterBtn = document.getElementById("tabRegisterBtn");

const userLoginForm = document.getElementById("userLoginForm");
const userRegisterForm = document.getElementById("userRegisterForm");
const userLoginError = document.getElementById("userLoginError");
const userRegisterError = document.getElementById("userRegisterError");

const inquiryLockedNotice = document.getElementById("inquiryLockedNotice");
const inquiryForm = document.getElementById("inquiryForm");
const inquiryFeedback = document.getElementById("inquiryFeedback");
const contactAuthStatusBadge = document.getElementById("contactAuthStatusBadge");
const submittedFeedbackSection = document.getElementById("submittedFeedbackSection");
const submittedFeedbackList = document.getElementById("submittedFeedbackList");

function getUsersDb() {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_DB_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsersDb(users) {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(userObj) {
  if (userObj) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userObj));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  syncUserAuthUI();
}

function getFeedbacks() {
  try {
    const parsed = JSON.parse(localStorage.getItem(FEEDBACKS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFeedbacks(list) {
  localStorage.setItem(FEEDBACKS_KEY, JSON.stringify(list));
}

function switchAuthTab(mode) {
  if (!userLoginForm || !userRegisterForm) return;
  if (userLoginError) userLoginError.textContent = "";
  if (userRegisterError) userRegisterError.textContent = "";

  if (mode === "register") {
    tabRegisterBtn?.classList.add("is-active");
    tabLoginBtn?.classList.remove("is-active");
    userRegisterForm.style.display = "block";
    userLoginForm.style.display = "none";
  } else {
    tabLoginBtn?.classList.add("is-active");
    tabRegisterBtn?.classList.remove("is-active");
    userLoginForm.style.display = "block";
    userRegisterForm.style.display = "none";
  }
}

function openAuthModal(mode = "login") {
  switchAuthTab(mode);
  authModalBackdrop?.classList.add("is-open");
  userAuthModal?.classList.add("is-open");
}

function closeAuthModal() {
  authModalBackdrop?.classList.remove("is-open");
  userAuthModal?.classList.remove("is-open");
}

openLoginModalBtn?.addEventListener("click", () => openAuthModal("login"));
openRegisterModalBtn?.addEventListener("click", () => openAuthModal("register"));
lockedLoginBtn?.addEventListener("click", () => openAuthModal("login"));
lockedRegisterBtn?.addEventListener("click", () => openAuthModal("register"));
closeAuthModalBtn?.addEventListener("click", closeAuthModal);
authModalBackdrop?.addEventListener("click", closeAuthModal);
tabLoginBtn?.addEventListener("click", () => switchAuthTab("login"));
tabRegisterBtn?.addEventListener("click", () => switchAuthTab("register"));

// Register Submit
userRegisterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("regFullName")?.value.trim();
  const phone = document.getElementById("regPhone")?.value.trim();
  const email = document.getElementById("regEmail")?.value.trim().toLowerCase();
  const password = document.getElementById("regPassword")?.value || "";
  const confirm = document.getElementById("regPasswordConfirm")?.value || "";

  if (!fullName || !phone || !password) {
    if (userRegisterError) userRegisterError.textContent = "Нэр, утас болон нууц үгээ бүрэн оруулна уу.";
    return;
  }
  if (password.length < 6) {
    if (userRegisterError) userRegisterError.textContent = "Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой.";
    return;
  }
  if (password !== confirm) {
    if (userRegisterError) userRegisterError.textContent = "Давтсан нууц үг таарахгүй байна.";
    return;
  }

  const users = getUsersDb();
  const exists = users.some(
    (u) => u.phone === phone || (email && u.email && u.email === email)
  );
  if (exists) {
    if (userRegisterError) userRegisterError.textContent = "Энэ утасны дугаар эсвэл и-мэйл аль хэдийн бүртгэгдсэн байна.";
    return;
  }

  const newUser = {
    id: `USR-${Date.now()}`,
    fullName,
    phone,
    email: email || "",
    password
  };
  users.push(newUser);
  saveUsersDb(users);

  userRegisterForm.reset();
  setCurrentUser({ id: newUser.id, fullName: newUser.fullName, phone: newUser.phone, email: newUser.email });
  closeAuthModal();
});

// Login Submit
userLoginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const identifier = (document.getElementById("loginPhoneOrEmail")?.value || "").trim().toLowerCase();
  const password = document.getElementById("loginPassword")?.value || "";

  if (!identifier || !password) {
    if (userLoginError) userLoginError.textContent = "Утас/и-мэйл болон нууц үгээ оруулна уу.";
    return;
  }

  const users = getUsersDb();
  const found = users.find(
    (u) =>
      (u.phone.toLowerCase() === identifier || (u.email && u.email.toLowerCase() === identifier)) &&
      u.password === password
  );

  if (!found) {
    if (userLoginError) userLoginError.textContent = "Бүртгэл олдсонгүй эсвэл нууц үг буруу байна.";
    return;
  }

  userLoginForm.reset();
  setCurrentUser({ id: found.id, fullName: found.fullName, phone: found.phone, email: found.email });
  closeAuthModal();
});

userLogoutBtn?.addEventListener("click", () => {
  setCurrentUser(null);
});

function renderSubmittedFeedbacks() {
  if (!submittedFeedbackSection || !submittedFeedbackList) return;
  const currentUser = getCurrentUser();
  const all = getFeedbacks();
  if (!currentUser || all.length === 0) {
    submittedFeedbackSection.style.display = "none";
    return;
  }
  const userItems = all.filter((f) => f.userId === currentUser.id);
  if (userItems.length === 0) {
    submittedFeedbackSection.style.display = "none";
    return;
  }
  submittedFeedbackSection.style.display = "block";
  submittedFeedbackList.innerHTML = userItems
    .map(
      (item) => `
        <div class="feedback-item">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
            <strong>${item.category}</strong>
            <span style="font-size:11px;color:var(--muted);">${item.createdAt}</span>
          </div>
          <div style="color:var(--text);">${item.message}</div>
        </div>
      `
    )
    .join("");
}

function syncUserAuthUI() {
  const user = getCurrentUser();
  const inqNameEl = document.getElementById("inqName");
  const inqPhoneEl = document.getElementById("inqPhone");
  const cartCustName = document.getElementById("customerName");
  const cartCustPhone = document.getElementById("customerPhone");

  if (user) {
    if (guestAuthActions) guestAuthActions.style.display = "none";
    if (loggedUserActions) loggedUserActions.style.display = "flex";
    if (headerUserBadge) headerUserBadge.textContent = `👤 ${user.fullName}`;

    if (inquiryLockedNotice) inquiryLockedNotice.style.display = "none";
    if (inquiryForm) inquiryForm.style.display = "block";
    if (contactAuthStatusBadge) {
      contactAuthStatusBadge.textContent = `Нэвтэрсэн: ${user.fullName}`;
      contactAuthStatusBadge.style.backgroundColor = "#dcfce7";
      contactAuthStatusBadge.style.color = "#166534";
    }

    if (inqNameEl) inqNameEl.value = user.fullName;
    if (inqPhoneEl) inqPhoneEl.value = user.phone;
    if (cartCustName && !cartCustName.value) cartCustName.value = user.fullName;
    if (cartCustPhone && !cartCustPhone.value) cartCustPhone.value = user.phone;
  } else {
    if (guestAuthActions) guestAuthActions.style.display = "flex";
    if (loggedUserActions) loggedUserActions.style.display = "none";

    if (inquiryLockedNotice) inquiryLockedNotice.style.display = "block";
    if (inquiryForm) inquiryForm.style.display = "none";
    if (contactAuthStatusBadge) {
      contactAuthStatusBadge.textContent = "Зөвхөн нэвтэрсэн хэрэглэгч";
      contactAuthStatusBadge.style.backgroundColor = "";
      contactAuthStatusBadge.style.color = "";
    }
    if (inqNameEl) inqNameEl.value = "";
    if (inqPhoneEl) inqPhoneEl.value = "";
  }
  renderSubmittedFeedbacks();
}

inquiryForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    openAuthModal("login");
    return;
  }

  const category = document.getElementById("inqCategory")?.value || "Үйлчилгээний санал";
  const message = document.getElementById("inqMessage")?.value.trim();

  if (!message) {
    if (inquiryFeedback) inquiryFeedback.textContent = "Санал хүсэлтийн агуулгаа бичнэ үү.";
    return;
  }

  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const createdAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

  const feedbacks = getFeedbacks();
  feedbacks.unshift({
    id: `FB-${Date.now()}`,
    userId: user.id,
    userName: user.fullName,
    phone: user.phone,
    category,
    message,
    createdAt
  });
  saveFeedbacks(feedbacks);

  if (inquiryFeedback) {
    inquiryFeedback.textContent = `Баярлалаа, ${user.fullName}! Таны санал амжилттай бүртгэгдлээ.`;
  }
  const msgEl = document.getElementById("inqMessage");
  if (msgEl) msgEl.value = "";
  renderSubmittedFeedbacks();
});

syncUserAuthUI();

updateCartUI();


// =========================================================================
// Standalone Admin Page (admin.html) + Cross-Tab Order Sync (localStorage)
// =========================================================================
const ORDERS_STORAGE_KEY = "tungalagOrdersV1";

const customerNameInput = document.getElementById("customerName");
const customerPhoneInput = document.getElementById("customerPhone");
const deliveryAddressInput = document.getElementById("deliveryAddress");
const adminKpisEl = document.getElementById("adminKpis") || document.getElementById("admin-kpis-section");
const adminOrdersBody = document.getElementById("adminOrdersBody");
const adminSearchInput = document.getElementById("adminSearchInput");
const adminSeedDemoBtn = document.getElementById("adminSeedDemoBtn");
const adminClearAllBtn = document.getElementById("adminClearAllBtn");

let adminStatusFilter = "all";
let adminSearchQuery = "";
let activeDraftInvoice = null;

function escapeAddr(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function formatOrderDateTime(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return { datePart: "—", timePart: "", full: isoString || "—" };
  const pad = (n) => String(n).padStart(2, "0");
  const datePart = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const timePart = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  return { datePart, timePart, full: `${datePart} ${timePart}` };
}

function getRelativeOrderTime(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 60) return "Дөнгөж сая";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} мин өмнө`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} цагийн өмнө`;
  return `${Math.floor(diffHr / 24)} өдрийн өмнө`;
}

function createDemoOrders() {
  const now = Date.now();
  return [
    {
      id: "ORD-1042",
      invoiceId: "QP-TNG-841920",
      orderedAt: new Date(now - 25 * 60 * 1000).toISOString(),
      customerName: "Д. Болормаа",
      phone: "9911-4820",
      district: "Сүхбаатар",
      address: "1-р хороо, Сүхбаатарын талбай орчим, 14-р байр, 22 тоот",
      timeSlot: "12:00–15:00",
      wallet: "khan",
      items: [
        { name: "19 л Савтай Цэвэр Ус", qty: 3, price: 7500 },
        { name: "Шүлтлэг Ус pH 8.5 (6 × 1 л)", qty: 1, price: 15000 }
      ],
      subtotal: 37500,
      deliveryFee: 3000,
      grandTotal: 40500,
      status: "Төлөгдсөн"
    },
    {
      id: "ORD-1041",
      invoiceId: "QP-TNG-841504",
      orderedAt: new Date(now - 2 * 3600 * 1000).toISOString(),
      customerName: "Г. Тэмүүлэн",
      phone: "8809-3312",
      district: "Хан-Уул",
      address: "11-р хороо, Зайсан, 7-р байр, 105 тоот",
      timeSlot: "15:00–18:00",
      wallet: "toki",
      items: [
        { name: "0.5 л Савтай Цэвэр Ус (12 ш)", qty: 2, price: 9600 }
      ],
      subtotal: 19200,
      deliveryFee: 4000,
      grandTotal: 23200,
      status: "Хүлээгдэж буй"
    },
    {
      id: "ORD-1040",
      invoiceId: "QP-TNG-839811",
      orderedAt: new Date(now - 6 * 3600 * 1000).toISOString(),
      customerName: "Э. Сарантуяа",
      phone: "9502-7741",
      district: "Баянгол",
      address: "3-р хороо, 26-р байр, 48 тоот",
      timeSlot: "09:00–12:00",
      wallet: "golomt",
      items: [
        { name: "19 л Савтай Цэвэр Ус", qty: 4, price: 7500 },
        { name: "1.5 л Савтай Эрдэст Ус (6 ш)", qty: 2, price: 10800 }
      ],
      subtotal: 51600,
      deliveryFee: 3500,
      grandTotal: 55100,
      status: "Хүргэгдсэн"
    }
  ];
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw === null) {
      const seeded = createDemoOrders();
      saveOrders(seeded, false);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrders(orders, shouldRender = true) {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  if (shouldRender && adminOrdersBody) {
    renderAdminDashboard();
  }
}

function upsertOrderFromCheckout(forcePaid = false) {
  if (!activeDraftInvoice) return null;
  const orders = loadOrders();
  const nextStatus = forcePaid ? "Төлөгдсөн" : activeDraftInvoice.status;
  const record = {
    ...activeDraftInvoice,
    wallet: qpayWalletSelect?.value || activeDraftInvoice.wallet || "khan",
    status: nextStatus
  };
  const idx = orders.findIndex((o) => o.id === record.id);
  if (idx >= 0) {
    orders[idx] = record;
  } else {
    orders.unshift(record);
  }
  activeDraftInvoice = record;
  saveOrders(orders);
  return record;
}

if (qpayStartBtn) {
  const freshStartBtn = qpayStartBtn.cloneNode(true);
  qpayStartBtn.parentNode.replaceChild(freshStartBtn, qpayStartBtn);
  freshStartBtn.addEventListener("click", () => {
    const { subtotal, deliveryFee, grandTotal } = getTotals();
    if (cart.length === 0 || grandTotal <= 0) {
      alert("Эхлээд сагсанд усны бүтээгдэхүүн нэмнэ үү.");
      return;
    }
    const address = deliveryAddressInput?.value.trim() || "";
    if (!address) {
      alert("Хүргэлтийн байр, гудамжаа бичнэ үү.");
      deliveryAddressInput?.focus();
      return;
    }
    const invoiceCode = `QP-TNG-${Date.now().toString().slice(-6)}`;
    const orderId = `ORD-${String(Date.now()).slice(-4)}`;
    const slot = timeSlotSelect?.value || "09:00–12:00";
    const district = districtSelect?.value || "Сүхбаатар";
    const cName = customerNameInput?.value.trim() || "Зочин захиалагч";
    const cPhone = customerPhoneInput?.value.trim() || "—";

    activeDraftInvoice = {
      id: orderId,
      invoiceId: invoiceCode,
      orderedAt: new Date().toISOString(),
      customerName: cName,
      phone: cPhone,
      district,
      address,
      timeSlot: slot,
      wallet: qpayWalletSelect?.value || "khan",
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        price: item.price
      })),
      subtotal,
      deliveryFee,
      grandTotal,
      status: "Хүлээгдэж буй"
    };

    if (qpayPanel) qpayPanel.style.display = "block";
    if (qpayInvoiceId) {
      qpayInvoiceId.textContent = `Нэхэмжлэх: ${invoiceCode} · ${district} (${slot}) · ${grandTotal.toLocaleString()}₮`;
    }
    const badge = document.getElementById("qpayStatusBadge");
    if (badge) {
      badge.textContent = "Хүлээгдэж буй (Туршилт)";
      badge.style.backgroundColor = "#fef3c7";
      badge.style.color = "#92400e";
    }
    renderMockQrMatrix(`${invoiceCode}:${grandTotal}:${activeDraftInvoice.wallet}`);
    upsertOrderFromCheckout(false);
  });
}

if (qpayVerifyBtn) {
  const freshVerifyBtn = qpayVerifyBtn.cloneNode(true);
  qpayVerifyBtn.parentNode.replaceChild(freshVerifyBtn, qpayVerifyBtn);
  freshVerifyBtn.addEventListener("click", () => {
    const badge = document.getElementById("qpayStatusBadge");
    if (badge) {
      badge.textContent = "Туршилтын төлөв баталгаажсан";
      badge.style.backgroundColor = "#dcfce7";
      badge.style.color = "#166534";
    }
    upsertOrderFromCheckout(true);
  });
}

window.updateOrderStatus = function (orderId, newStatus) {
  const updated = loadOrders().map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
  saveOrders(updated);
};

window.deleteOrder = function (orderId) {
  saveOrders(loadOrders().filter((o) => o.id !== orderId));
};

adminSeedDemoBtn?.addEventListener("click", () => {
  const sampleDistricts = Object.keys(DISTRICT_FEES);
  const sampleNames = ["Б. Мөнх-Эрдэнэ", "О. Номин", "Ц. Ганзориг", "А. Энхтуяа"];
  const sampleSlots = ["09:00–12:00", "12:00–15:00", "15:00–18:00", "18:00–21:00"];
  const prod = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  const qty = Math.floor(Math.random() * 3) + 1;
  const district = sampleDistricts[Math.floor(Math.random() * sampleDistricts.length)];
  const subtotal = prod.price * qty;
  const deliveryFee = DISTRICT_FEES[district];
  const stamp = Date.now();

  const newOrder = {
    id: `ORD-${String(stamp).slice(-4)}`,
    invoiceId: `QP-TNG-${String(stamp).slice(-6)}`,
    orderedAt: new Date(stamp - Math.floor(Math.random() * 180) * 60 * 1000).toISOString(),
    customerName: sampleNames[Math.floor(Math.random() * sampleNames.length)],
    phone: `99${Math.floor(100000 + Math.random() * 899999)}`,
    district,
    address: `${Math.floor(Math.random() * 20) + 1}-р хороо, ${Math.floor(Math.random() * 60) + 1}-р байр, ${Math.floor(Math.random() * 120) + 1} тоот`,
    timeSlot: sampleSlots[Math.floor(Math.random() * sampleSlots.length)],
    wallet: "khan",
    items: [{ name: prod.name, qty, price: prod.price }],
    subtotal,
    deliveryFee,
    grandTotal: subtotal + deliveryFee,
    status: "Хүлээгдэж буй"
  };

  const orders = loadOrders();
  orders.unshift(newOrder);
  saveOrders(orders);
});

adminClearAllBtn?.addEventListener("click", () => {
  saveOrders([]);
});

document.querySelectorAll("#adminStatusFilters .filter-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#adminStatusFilters .filter-tab").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    adminStatusFilter = btn.dataset.status || "all";
    renderAdminDashboard();
  });
});

adminSearchInput?.addEventListener("input", (e) => {
  adminSearchQuery = (e.target.value || "").trim().toLowerCase();
  renderAdminDashboard();
});

window.addEventListener("storage", (e) => {
  if (e.key === ORDERS_STORAGE_KEY && adminOrdersBody) {
    renderAdminDashboard();
  }
});

function getStatusPillStyle(status) {
  switch (status) {
    case "Төлөгдсөн":
      return "background:#dcfce7;color:#166534;";
    case "Хүргэгдсэн":
      return "background:#e0f2fe;color:#0369a1;";
    default:
      return "background:#fef3c7;color:#92400e;";
  }
}

function renderAdminDashboard() {
  const orders = loadOrders();
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.grandTotal) || 0), 0);
  const pendingCount = orders.filter((o) => o.status === "Хүлээгдэж буй").length;
  const paidCount = orders.filter((o) => o.status === "Төлөгдсөн").length;
  const deliveredCount = orders.filter((o) => o.status === "Хүргэгдсэн").length;

  if (adminKpisEl) {
    adminKpisEl.innerHTML = `
      <div class="admin-kpi">
        <div class="admin-kpi__label">Нийт захиалга</div>
        <div class="admin-kpi__value">${orders.length}</div>
      </div>
      <div class="admin-kpi">
        <div class="admin-kpi__label">Нийт борлуулалт</div>
        <div class="admin-kpi__value">${totalRevenue.toLocaleString()}₮</div>
      </div>
      <div class="admin-kpi">
        <div class="admin-kpi__label">Төлөгдсөн / Хүргэгдсэн</div>
        <div class="admin-kpi__value">${paidCount} / ${deliveredCount}</div>
      </div>
      <div class="admin-kpi">
        <div class="admin-kpi__label">Хүлээгдэж буй</div>
        <div class="admin-kpi__value">${pendingCount}</div>
      </div>
    `;
  }

  if (!adminOrdersBody) return;

  const filtered = orders.filter((o) => {
    const matchesStatus = adminStatusFilter === "all" || o.status === adminStatusFilter;
    if (!matchesStatus) return false;
    if (!adminSearchQuery) return true;
    const itemsText = (o.items || []).map((i) => i.name).join(" ").toLowerCase();
    const dt = formatOrderDateTime(o.orderedAt).full.toLowerCase();
    return (
      (o.id || "").toLowerCase().includes(adminSearchQuery) ||
      (o.invoiceId || "").toLowerCase().includes(adminSearchQuery) ||
      (o.customerName || "").toLowerCase().includes(adminSearchQuery) ||
      (o.phone || "").toLowerCase().includes(adminSearchQuery) ||
      (o.district || "").toLowerCase().includes(adminSearchQuery) ||
      (o.address || "").toLowerCase().includes(adminSearchQuery) ||
      itemsText.includes(adminSearchQuery) ||
      dt.includes(adminSearchQuery)
    );
  });

  if (filtered.length === 0) {
    adminOrdersBody.innerHTML = `
      <tr>
        <td colspan="8" style="text-align:center;padding:28px;color:var(--muted);">
          Тохирох захиалга олдсонгүй. Шинэ захиалга үүсгэх эсвэл "+ Жишээ захиалга" товчийг дарна уу.
        </td>
      </tr>
    `;
    return;
  }

  adminOrdersBody.innerHTML = filtered
    .map((o) => {
      const dt = formatOrderDateTime(o.orderedAt);
      const rel = getRelativeOrderTime(o.orderedAt);
      const itemsHtml = (o.items || [])
        .map((i) => `<div>• ${i.name} <strong>×${i.qty}</strong></div>`)
        .join("");

      return `
        <tr>
          <td>
            <div style="font-weight:800;">${o.id}</div>
            <div style="font-size:11px;color:var(--muted);">${o.invoiceId || "—"}</div>
          </td>
          <td>
            <div style="font-weight:700;">${dt.datePart} <span style="color:var(--primary);">${dt.timePart}</span></div>
            <div style="font-size:11px;color:var(--muted);">${rel}</div>
          </td>
          <td>
            <div style="font-weight:700;">${o.customerName || "—"}</div>
            <div style="font-size:11px;color:var(--muted);">${o.phone || "—"}</div>
          </td>
          <td style="font-size:12px;">${itemsHtml || "—"}</td>
          <td>
            <div style="font-weight:600;">${o.district}</div>
            <div style="font-size:11px;color:var(--text, inherit);max-width:200px;">${o.address ? escapeAddr(o.address) : "—"}</div>
            <div style="font-size:11px;color:var(--muted);">Цаг: ${o.timeSlot}</div>
          </td>
          <td>
            <div style="font-weight:800;">${Number(o.grandTotal || 0).toLocaleString()}₮</div>
            <div style="font-size:11px;color:var(--muted);">Хүргэлт: ${Number(o.deliveryFee || 0).toLocaleString()}₮</div>
          </td>
          <td>
            <span class="status-pill" style="${getStatusPillStyle(o.status)}">${o.status}</span>
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:6px;">
              <select aria-label="Төлөв өөрчлөх" class="admin-status-select" onchange="updateOrderStatus('${o.id}', this.value)">
                <option value="Хүлээгдэж буй" ${o.status === "Хүлээгдэж буй" ? "selected" : ""}>Хүлээгдэж буй</option>
                <option value="Төлөгдсөн" ${o.status === "Төлөгдсөн" ? "selected" : ""}>Төлөгдсөн</option>
                <option value="Хүргэгдсэн" ${o.status === "Хүргэгдсэн" ? "selected" : ""}>Хүргэгдсэн</option>
              </select>
              <button type="button" class="qty-btn" title="Устгах" onclick="deleteOrder('${o.id}')">🗑</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

loadOrders();
if (adminOrdersBody) {
  renderAdminDashboard();
}

// Admin Username + Password Authentication Gate (admin.html only)
const ADMIN_SESSION_KEY = "tungalagAdminSessionUser";
const ADMIN_ACCOUNTS = {
  admin: "admin123",
  manager: "tungalag2026"
};

const adminLoginGate = document.getElementById("adminLoginGate");
const adminAppContainer = document.getElementById("adminAppContainer");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminUsernameInput = document.getElementById("adminUsernameInput");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const adminRememberCheck = document.getElementById("adminRememberCheck");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const adminLoginError = document.getElementById("adminLoginError");
const adminLogoutBtn = document.getElementById("adminLogoutBtn");
const adminActiveUserBadge = document.getElementById("adminActiveUserBadge");
const loginThemeToggleBtn = document.getElementById("loginThemeToggleBtn");
const loginThemeIcon = document.getElementById("loginThemeIcon");

let failedLoginAttempts = 0;

function syncLoginThemeIcon() {
  if (loginThemeIcon) {
    loginThemeIcon.textContent = htmlEl.classList.contains("dark") ? "☀️" : "🌙";
  }
}
syncLoginThemeIcon();

loginThemeToggleBtn?.addEventListener("click", () => {
  const next = htmlEl.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
  syncLoginThemeIcon();
});

togglePasswordBtn?.addEventListener("click", () => {
  if (!adminPasswordInput) return;
  const isHidden = adminPasswordInput.type === "password";
  adminPasswordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "🙈" : "👁";
});

function getAuthenticatedAdmin() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) || localStorage.getItem(ADMIN_SESSION_KEY);
}

function updateAdminAuthView() {
  if (!adminLoginGate || !adminAppContainer) return;
  const currentUser = getAuthenticatedAdmin();
  const isAuthed = Boolean(currentUser);
  adminLoginGate.style.display = isAuthed ? "none" : "flex";
  adminAppContainer.style.display = isAuthed ? "block" : "none";
  if (isAuthed) {
    if (adminActiveUserBadge) {
      adminActiveUserBadge.textContent = `👤 ${currentUser}`;
    }
    if (adminOrdersBody) {
      renderAdminDashboard();
    }
    if (typeof renderAdminFeedbacks === "function") {
      renderAdminFeedbacks();
    }
  }
}

adminLoginForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (failedLoginAttempts >= 5) {
    if (adminLoginError) {
      adminLoginError.textContent = "Хэт олон удаа буруу оролдлоо. Хуудсыг дахин ачаалж оролдоно уу.";
    }
    return;
  }

  const username = (adminUsernameInput?.value || "").trim().toLowerCase();
  const password = adminPasswordInput?.value || "";

  if (!username || !password) {
    if (adminLoginError) {
      adminLoginError.textContent = "Нэвтрэх нэр болон нууц үгээ бүрэн оруулна уу.";
    }
    return;
  }

  if (ADMIN_ACCOUNTS[username] && ADMIN_ACCOUNTS[username] === password) {
    failedLoginAttempts = 0;
    if (adminRememberCheck?.checked) {
      localStorage.setItem(ADMIN_SESSION_KEY, username);
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } else {
      sessionStorage.setItem(ADMIN_SESSION_KEY, username);
      localStorage.removeItem(ADMIN_SESSION_KEY);
    }
    if (adminLoginError) adminLoginError.textContent = "";
    adminLoginForm.reset();
    if (adminPasswordInput) adminPasswordInput.type = "password";
    if (togglePasswordBtn) togglePasswordBtn.textContent = "👁";
    
// =========================================================================
// Admin Feedback Management (admin.html)
// =========================================================================
const adminFeedbackList = document.getElementById("adminFeedbackList");
const adminFeedbackSearchInput = document.getElementById("adminFeedbackSearchInput");
const adminClearFeedbacksBtn = document.getElementById("adminClearFeedbacksBtn");
let adminFeedbackSearchQuery = "";

function escapeFeedbackHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function deleteAdminFeedback(id) {
  if (typeof getFeedbacks !== "function" || typeof saveFeedbacks !== "function") return;
  const updated = getFeedbacks().filter((item) => String(item.id) !== String(id));
  saveFeedbacks(updated);
  renderAdminFeedbacks();
  if (typeof renderSubmittedFeedbacks === "function") {
    renderSubmittedFeedbacks();
  }
}

function renderAdminFeedbacks() {
  if (!adminFeedbackList || typeof getFeedbacks !== "function") return;

  const allFeedbacks = getFeedbacks();
  const filtered = allFeedbacks.filter((item) => {
    if (!adminFeedbackSearchQuery) return true;
    const haystack = [
      item.userName,
      item.phone,
      item.userPhone,
      item.category,
      item.message,
      item.createdAt
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(adminFeedbackSearchQuery);
  });

  if (filtered.length === 0) {
    adminFeedbackList.innerHTML = `
      <div style="padding:18px;border:1px dashed var(--border);border-radius:12px;color:var(--muted);font-size:14px;">
        ${allFeedbacks.length === 0
          ? "Одоогоор ирсэн санал хүсэлт алга байна."
          : "Хайлтад тохирох санал хүсэлт олдсонгүй."}
      </div>
    `;
    return;
  }

  adminFeedbackList.innerHTML = filtered
    .map(
      (item) => `
      <article class="feedback-item" style="padding:14px 16px;border:1px solid var(--border);border-radius:12px;background:var(--bg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:6px;">
          <div>
            <strong>${escapeFeedbackHtml(item.userName || "Хэрэглэгч")}</strong>
            <span style="color:var(--muted);font-size:12px;margin-left:6px;">(${escapeFeedbackHtml(item.phone || item.userPhone || "—")})</span>
            <span class="product-card__badge" style="margin-left:8px;">${escapeFeedbackHtml(item.category || "Санал")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:12px;color:var(--muted);">${escapeFeedbackHtml(item.createdAt || "")}</span>
            <button
              type="button"
              class="btn btn--secondary"
              style="padding:5px 10px;font-size:12px;"
              onclick="deleteAdminFeedback('${escapeFeedbackHtml(item.id)}')"
            >
              Устгах
            </button>
          </div>
        </div>
        <p style="margin:0;font-size:14px;line-height:1.5;white-space:pre-line;">${escapeFeedbackHtml(item.message || "")}</p>
      </article>
    `
    )
    .join("");
}

adminFeedbackSearchInput?.addEventListener("input", (e) => {
  adminFeedbackSearchQuery = (e.target.value || "").trim().toLowerCase();
  renderAdminFeedbacks();
});

adminClearFeedbacksBtn?.addEventListener("click", () => {
  if (typeof saveFeedbacks !== "function") return;
  saveFeedbacks([]);
  renderAdminFeedbacks();
  if (typeof renderSubmittedFeedbacks === "function") {
    renderSubmittedFeedbacks();
  }
});

window.addEventListener("storage", (e) => {
  if (typeof FEEDBACKS_KEY !== "undefined" && e.key === FEEDBACKS_KEY && adminFeedbackList) {
    renderAdminFeedbacks();
  }
});

if (adminFeedbackList) {
  renderAdminFeedbacks();
}

updateAdminAuthView();
  } else {
    failedLoginAttempts += 1;
    if (adminLoginError) {
      adminLoginError.textContent = `Нэвтрэх нэр эсвэл нууц үг буруу байна (${failedLoginAttempts}/5).`;
    }
  }
});

adminLogoutBtn?.addEventListener("click", () => {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  localStorage.removeItem(ADMIN_SESSION_KEY);
  updateAdminAuthView();
});

updateAdminAuthView();
