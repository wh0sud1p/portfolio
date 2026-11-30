"use strict";

const products = [
  { id: "lamp", name: "Arc desk lamp", category: "desk", detail: "Powder-coated steel", price: 64, icon: '<path d="M9 21h6m-3 0v-7m0 0 7-5-4-5H9l-4 5 7 5Zm-7-5h7"/>' },
  { id: "notebook", name: "Daily notebook", category: "desk", detail: "Recycled paper · 160 pages", price: 18, icon: '<path d="M6 4.5A2.5 2.5 0 0 1 8.5 2H20v18H8.5A2.5 2.5 0 0 0 6 22Zm0 0V22M10 6h6M10 10h6"/>' },
  { id: "tray", name: "Catch-all tray", category: "home", detail: "Solid ash wood", price: 32, icon: '<path d="M4 8h16l-2 11H6L4 8Zm-1 0 2-4h14l2 4M9 12h6"/>' },
  { id: "mug", name: "Stoneware mug", category: "home", detail: "Hand-finished ceramic", price: 24, icon: '<path d="M5 7h12v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7Zm12 2h2a2 2 0 1 1 0 4h-2M8 4h6"/>' },
  { id: "pouch", name: "Everyday pouch", category: "accessories", detail: "Canvas · zip closure", price: 28, icon: '<path d="M4 8h16l1 12H3L4 8Zm0 0 2-4h12l2 4M8 12h8"/>' },
  { id: "bottle", name: "Travel bottle", category: "accessories", detail: "Insulated stainless steel", price: 38, icon: '<path d="M9 3h6v3l2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-2V3Zm0 5h8M10 3h4"/>' },
];

const productList = document.querySelector("#product-list");
const searchInput = document.querySelector("#product-search");
const filterButtons = Array.from(document.querySelectorAll("[data-category]"));
const productCount = document.querySelector("#product-count");
const catalogStatus = document.querySelector("#catalog-status");
const cartDialog = document.querySelector("#cart-dialog");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartStatus = document.querySelector("#cart-status");
const cart = new Map();
let activeCategory = "all";

function setStatus(element, message, kind = "") {
  element.textContent = message;
  element.dataset.kind = kind;
}

function renderProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.detail} ${product.category}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  productList.replaceChildren();
  productCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "item" : "items"}`;
  setStatus(catalogStatus, visibleProducts.length ? "" : "No products match that search.");

  visibleProducts.forEach((product) => {
    const article = document.createElement("article");
    article.className = "product";
    const art = document.createElement("div");
    art.className = "product-art";
    art.setAttribute("aria-hidden", "true");
    art.innerHTML = `<svg class="icon" viewBox="0 0 24 24">${product.icon}</svg>`;

    const category = document.createElement("p");
    category.className = "product__meta";
    category.textContent = product.category;
    const title = document.createElement("h3");
    title.className = "product__name";
    title.textContent = product.name;
    const detail = document.createElement("p");
    detail.className = "product__meta";
    detail.textContent = product.detail;
    const bottom = document.createElement("div");
    bottom.className = "product__bottom";
    const price = document.createElement("span");
    price.className = "product__price";
    price.textContent = `$${product.price.toFixed(2)}`;
    const addButton = document.createElement("button");
    addButton.className = "button";
    addButton.type = "button";
    addButton.dataset.add = product.id;
    addButton.textContent = "Add to bag";
    bottom.append(price, addButton);
    article.append(art, category, title, detail, bottom);
    productList.append(article);
  });
}

function renderCart() {
  cartItems.replaceChildren();
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((quantity, productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    totalItems += quantity;
    totalPrice += product.price * quantity;
    const row = document.createElement("div");
    row.className = "cart-row";
    const info = document.createElement("div");
    const name = document.createElement("p");
    name.className = "cart-row__name";
    name.textContent = product.name;
    const detail = document.createElement("p");
    detail.className = "cart-row__meta";
    detail.textContent = `${quantity} × $${product.price.toFixed(2)}`;
    info.append(name, detail);
    const removeButton = document.createElement("button");
    removeButton.className = "text-link";
    removeButton.type = "button";
    removeButton.dataset.remove = productId;
    removeButton.textContent = "Remove";
    row.append(info, removeButton);
    cartItems.append(row);
  });

  cartCount.textContent = String(totalItems);
  cartSubtotal.textContent = `$${totalPrice.toFixed(2)}`;
  if (totalItems === 0) {
    const empty = document.createElement("p");
    empty.className = "status-message";
    empty.textContent = "Your bag is empty.";
    cartItems.append(empty);
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

productList.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (!addButton) {
    return;
  }
  const productId = addButton.dataset.add;
  cart.set(productId, (cart.get(productId) || 0) + 1);
  renderCart();
  setStatus(cartStatus, "Added to your bag.", "success");
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) {
    return;
  }
  cart.delete(removeButton.dataset.remove);
  renderCart();
  setStatus(cartStatus, "");
});

document.querySelector("#open-cart").addEventListener("click", () => cartDialog.showModal());
document.querySelector("#close-cart").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) {
    cartDialog.close();
  }
});

renderProducts();
renderCart();
