// ---------- Config ----------
const WHATSAPP_NUMBER = "254792388713"; // 0792388713 in international format, no +

// ---------- Product data ----------
// icon: any inline SVG path set (kept simple/lucide-style, stroke-based)
const ICONS = {
  chef: '<path d="m6 2 3 6 6-3-3 6"/><path d="M8 8 3 21l8-4"/><path d="M11 11 21 3"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  package: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="M3.3 7 12 12l8.7-5"/><path d="M12 22V12"/>',
  sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  shirt: '<path d="M20.4 14.5 16 10l4-4-3-3-5 3-5-3-3 3 4 4-4.4 4.5a2 2 0 0 0 0 2.8L6 20l6-3 6 3 3.6-3.7a2 2 0 0 0-.2-1.8Z"/>',
  flower: '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v7"/><path d="M12 22c1.7-1.7 3-3.7 3-6H9c0 2.3 1.3 4.3 3 6Z"/>',
  lamp: '<path d="m6 9 6-7 6 7"/><path d="M12 16v6"/><path d="M8 22h8"/><path d="M9.17 9h5.66l1.94 6.42a1 1 0 0 1-.96 1.58H8.19a1 1 0 0 1-.96-1.58Z"/>',
  droplet: '<path d="M12 2.69s-6 6.5-6 10.81a6 6 0 0 0 12 0c0-4.31-6-10.81-6-10.81Z"/>'
};

// HOW TO ADD A REAL PHOTO:
// 1. Drop the image file into the /images folder (e.g. images/knife-set.jpg)
// 2. Set that product's "image" below to the filename, e.g. image: "knife-set.jpg"
// 3. Leave image: null to keep showing the icon placeholder until you have a photo
const IMAGE_FOLDER = "images/"; // change this if you rename or move the folder

const PRODUCTS = [
  { id: 1, name: "Chef's Knife Set", cat: "Kitchen", price: 2500, icon: "chef", image: null, tag: "Bestseller", desc: "5-piece stainless set, non-slip grip." },
  { id: 2, name: "Sandwich Toastie Press", cat: "Kitchen", price: 1800, icon: "utensils", image: null, tag: "New", desc: "Non-stick plates, cool-touch handle." },
  { id: 3, name: "Ceramic Serving Bowl", cat: "Kitchen", price: 999, icon: "package", image: null, tag: null, desc: "Glazed stoneware, dishwasher safe." },
  { id: 4, name: "Alloy Ceramic-Panel Steamer", cat: "Appliances", price: 2200, icon: "sparkles", image: null, tag: "Bestseller", desc: "Compact garment steamer for daily wear." },
  { id: 5, name: "Waterproof Shoe Organizer", cat: "Storage", price: 1200, icon: "shirt", image: null, tag: null, desc: "Clear hanging panels, 12 pockets." },
  { id: 6, name: "Woven Storage Basket, set of 2", cat: "Storage", price: 1600, icon: "package", image: null, tag: null, desc: "Handwoven, collapsible, two sizes." },
  { id: 7, name: "Dried Botanical Vase Set", cat: "Décor", price: 1500, icon: "flower", image: null, tag: "New", desc: "Matte ceramic, pair of two heights." },
  { id: 8, name: "Rechargeable LED Table Lamp", cat: "Décor", price: 1900, icon: "lamp", image: null, tag: null, desc: "Touch dimmer, 8-hour battery." },
  { id: 9, name: "Non-Slip Bath Mat", cat: "Storage", price: 950, icon: "droplet", image: null, tag: null, desc: "Quick-dry diatomite stone." }
];

// ---------- State ----------
let currentCategory = "All";
let cart = {}; // { id: qty }

// ---------- Helpers ----------
function formatKES(n) {
  return "KSh " + n.toLocaleString("en-KE");
}
function iconSvg(name, size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#8F1259" stroke-width="1.3">${ICONS[name]}</svg>`;
}
// Returns a real <img> if the product has one set, otherwise the icon placeholder.
// onerror falls back to the icon too, so a missing/typo'd filename never breaks the layout.
function productMedia(p, size = 44) {
  if (p.image) {
    return `<img src="${IMAGE_FOLDER}${p.image}" alt="${p.name}" class="card-photo"
             onerror="this.replaceWith(Object.assign(document.createElement('div'), {innerHTML: iconSvg('${p.icon}', ${size})}).firstChild)">`;
  }
  return iconSvg(p.icon, size);
}
function getProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}
function cartItems() {
  return Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({ ...getProduct(id), qty }));
}
function cartCount() {
  return cartItems().reduce((s, i) => s + i.qty, 0);
}
function cartTotal() {
  return cartItems().reduce((s, i) => s + i.qty * i.price, 0);
}

// ---------- Rendering ----------
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list = currentCategory === "All" ? PRODUCTS : PRODUCTS.filter(p => p.cat === currentCategory);

  grid.innerHTML = list.map(p => {
    const qty = cart[p.id] || 0;
    return `
      <div class="card">
        ${p.tag ? `<div class="tag-corner">${p.tag.toUpperCase()}</div>` : ""}
        <div class="card-image ${p.image ? "has-photo" : ""}">${productMedia(p)}</div>
        <div class="card-body">
          <div class="card-cat">${p.cat.toUpperCase()}</div>
          <div class="card-name">${p.name}</div>
          <div class="card-desc">${p.desc}</div>
          <div class="card-row">
            <span class="mono card-price">${formatKES(p.price)}</span>
            ${qty === 0
              ? `<button class="add-btn" onclick="addToCart(${p.id})">Add</button>`
              : `<div class="qty-control">
                   <button onclick="changeQty(${p.id}, -1)" aria-label="Decrease quantity">−</button>
                   <span class="qty-val mono">${qty}</span>
                   <button onclick="changeQty(${p.id}, 1)" aria-label="Increase quantity">+</button>
                 </div>`
            }
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");
  const items = cartItems();

  document.getElementById("cartCount").textContent = cartCount();
  document.getElementById("cartCount").hidden = cartCount() === 0;

  if (items.length === 0) {
    body.innerHTML = `<div class="drawer-empty">🛍️<br>Nothing here yet — go add something you'll actually use.</div>`;
    footer.hidden = true;
    return;
  }

  body.innerHTML = items.map(i => `
    <div class="cart-line">
      <div class="cart-line-icon ${i.image ? "has-photo" : ""}">${productMedia(i, 22)}</div>
      <div class="cart-line-info">
        <div class="cart-line-name">${i.name}</div>
        <div class="cart-line-price mono">${formatKES(i.price)}</div>
      </div>
      <div class="qty-control">
        <button onclick="changeQty(${i.id}, -1)" aria-label="Decrease quantity">−</button>
        <span class="qty-val mono">${i.qty}</span>
        <button onclick="changeQty(${i.id}, 1)" aria-label="Increase quantity">+</button>
      </div>
    </div>
  `).join("");

  footer.hidden = false;
  document.getElementById("cartSubtotal").textContent = formatKES(cartTotal());
}

function renderOrderSummary() {
  const el = document.getElementById("orderSummary");
  const items = cartItems();
  el.innerHTML =
    items.map(i => `
      <div class="order-summary-line">
        <span>${i.name} × ${i.qty}</span>
        <span class="mono">${formatKES(i.price * i.qty)}</span>
      </div>
    `).join("") +
    `<div class="order-summary-total"><span>Total</span><span class="mono">${formatKES(cartTotal())}</span></div>`;
}

// ---------- Cart actions ----------
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderProducts();
  renderCart();
}
function changeQty(id, delta) {
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  renderProducts();
  renderCart();
}

// ---------- WhatsApp order ----------
function buildWhatsAppLink() {
  const name = document.getElementById("custName").value;
  const phone = document.getElementById("custPhone").value;
  const location = document.getElementById("custLocation").value;
  const notes = document.getElementById("custNotes").value;

  const lines = cartItems().map(i => `• ${i.name} x${i.qty} — ${formatKES(i.price * i.qty)}`);
  const msg =
    `Hello Fuchsia Homes, I'd like to order:\n\n` +
    lines.join("\n") +
    `\n\nTotal: ${formatKES(cartTotal())}\n\n` +
    `Name: ${name}\nPhone: ${phone}\nDelivery location: ${location}` +
    (notes ? `\nNotes: ${notes}` : "");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ---------- UI wiring ----------
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();

  // Category swatches
  document.getElementById("swatches").addEventListener("click", e => {
    const btn = e.target.closest(".swatch");
    if (!btn) return;
    document.querySelectorAll(".swatch").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;
    renderProducts();
  });

  // Cart drawer open/close
  const cartOverlay = document.getElementById("cartOverlay");
  const cartDrawer = document.getElementById("cartDrawer");
  document.getElementById("cartToggle").addEventListener("click", () => {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("show");
  });
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("show");
  }
  document.getElementById("cartClose").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // Checkout modal open/close
  const checkoutOverlay = document.getElementById("checkoutOverlay");
  const checkoutModal = document.getElementById("checkoutModal");
  function openCheckout() {
    closeCart();
    document.getElementById("checkoutForm").hidden = false;
    document.getElementById("checkoutSent").hidden = true;
    document.getElementById("modalTitle").textContent = "Checkout";
    renderOrderSummary();
    checkoutModal.classList.add("open");
    checkoutOverlay.classList.add("show");
  }
  function closeCheckout() {
    checkoutModal.classList.remove("open");
    checkoutOverlay.classList.remove("show");
  }
  document.getElementById("checkoutBtn").addEventListener("click", openCheckout);
  document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
  checkoutOverlay.addEventListener("click", closeCheckout);

  // Order form submit
  document.getElementById("orderForm").addEventListener("submit", e => {
    e.preventDefault();
    const link = buildWhatsAppLink();
    window.open(link, "_blank");
    document.getElementById("checkoutForm").hidden = true;
    document.getElementById("checkoutSent").hidden = false;
    document.getElementById("modalTitle").textContent = "Order ready to send";
    document.getElementById("reopenWhatsapp").href = link;
  });
});