const instagramChat = "https://ig.me/m/audiohub0";
const instagramProfile = "https://www.instagram.com/audiohub0/";

let products = [];
let quantityLimit = 1;
const catalogOrigin = document.documentElement.dataset.catalogOrigin ?? "";
const mediaUrl = (path) => path.startsWith("/api/photo/") ? catalogOrigin + path : path;
const salePrice = (product) => product.offerPrice ?? product.price;
const htmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => htmlEntities[char]);

const storageKey = "audio-hub-order-v1";
const priceFormat = new Intl.NumberFormat("es-ES", { useGrouping: "always" });
const money = (amount) => "RD$" + priceFormat.format(amount);
const byId = Object.create(null);

const grid = document.querySelector("#product-grid");
const productCount = document.querySelector("#product-count");
const emptyResults = document.querySelector("#empty-results");
const search = document.querySelector("#search");
const categoryButtons = [...document.querySelectorAll("[data-filter]")];
const detailsDialog = document.querySelector("#details-dialog");
const compareDialog = document.querySelector("#compare-dialog");
const compareFields = [...compareDialog.querySelectorAll("select")];
const orderDialog = document.querySelector("#order-dialog");
const orderItems = document.querySelector("#order-items");
const orderFooter = document.querySelector("#order-footer");
const orderEmpty = document.querySelector("#order-empty");
const orderTotal = document.querySelector("#order-total");
const checkoutButton = document.querySelector("#checkout-button");
const instagramContinue = document.querySelector("#instagram-continue");
const orderCount = document.querySelector(".order-count");
const copyFeedback = document.querySelector("#copy-feedback");
const copyFallback = document.querySelector("#order-copy-fallback");
const toast = document.querySelector("#toast");

let category = "all";
let toastTimeout;
const order = {};
const drafts = Object.create(null);

function loadOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const {id} of products) {
      const quantity = saved?.[id];
      if (Number.isSafeInteger(quantity) && quantity > 0 && quantity <= quantityLimit) {
        order[id] = quantity;
      }
    }
  } catch {
    // The order still works in memory when storage is unavailable.
  }
}

function saveOrder() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(order));
  } catch {
    // The order still works in memory when storage is unavailable.
  }
}

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").trim();
}

function stepper(product, context, value) {
  const isDraft = context === "draft";
  const number = isDraft
    ? `<input type="text" data-quantity-input="${product.id}" aria-label="Cantidad de ${escapeHtml(product.name)}" inputmode="numeric" maxlength="12" value="${escapeHtml(value)}">`
    : `<output aria-label="Cantidad de ${escapeHtml(product.name)}">${escapeHtml(value)}</output>`;
  return `
    <div class="qty" role="group" aria-label="Cantidad de ${escapeHtml(product.name)}">
      <button type="button" data-action="${context}-minus" data-id="${product.id}" aria-label="Reducir cantidad de ${escapeHtml(product.name)}" ${value <= 1 ? "disabled" : ""}>−</button>
      ${number}
      <button type="button" data-action="${context}-plus" data-id="${product.id}" aria-label="Aumentar cantidad de ${escapeHtml(product.name)}" ${value >= quantityLimit ? "disabled" : ""}>+</button>
    </div>`;
}

function productPhoto(product, { decorative = false, eager = false } = {}) {
  if (!product.image) {
    return decorative ? '<span class="photo-placeholder" aria-hidden="true"></span>' : '<span class="photo-pending">Foto pendiente</span>';
  }
  const source = escapeHtml(mediaUrl(product.image));
  const isPackshot = product.image.startsWith("img/");
  return `<img class="product-photo${isPackshot ? " packshot" : ""}" src="${source}"
    alt="${decorative ? "" : escapeHtml(product.alt || product.name)}" width="640" height="640"
    loading="${eager ? "eager" : "lazy"}" decoding="async">`;
}

document.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches(".product-photo")) return;
  const fallback = document.createElement("span");
  if (image.alt) {
    fallback.className = "photo-pending";
    fallback.textContent = "Foto no disponible";
  } else {
    fallback.className = "photo-placeholder";
    fallback.setAttribute("aria-hidden", "true");
  }
  image.replaceWith(fallback);
}, true);

function renderProducts() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  const visibleProducts = products.filter((product) => {
    const searchable = normalize([product.name, product.type, product.description, ...product.highlights].join(" "));
    const matchesCategory = category === "all" || product.category === category || (category === "offers" && product.offerPrice);
    return matchesCategory && terms.every(term => searchable.includes(term));
  });

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" aria-labelledby="title-${product.id}">
      <div class="product-visual">
        <div class="product-tags">
          <span class="category-tag">${escapeHtml(product.type)}</span>
          ${product.offerPrice ? '<span class="offer-tag">Oferta</span>' : ""}
        </div>
        <div class="product-media">${productPhoto(product)}</div>
      </div>
      <div class="product-body">
        <div class="product-title"><h3 id="title-${product.id}">${escapeHtml(product.name)}</h3><p class="price-line">${product.offerPrice ? `<del class="old-price">${money(product.price)}</del>` : ""}<span class="price">${money(salePrice(product))}</span></p></div>
        <p class="product-description">${escapeHtml(product.description)}</p>
        ${product.highlights.length ? `<ul class="highlights" aria-label="Características">${product.highlights.map(value => `<li>${escapeHtml(value)}</li>`).join("")}</ul>` : ""}
        <button class="detail-button" data-action="details" data-id="${product.id}" type="button" aria-label="Ficha técnica de ${escapeHtml(product.name)}"><span>Ver ficha técnica</span></button>
        <div class="product-actions">
          ${stepper(product, "draft", drafts[product.id])}
          <button class="button button-dark" type="button" data-action="add" data-id="${product.id}" aria-label="Agregar ${escapeHtml(product.name)} al pedido"><span aria-hidden="true">+</span> Agregar al pedido</button>
        </div>
      </div>
    </article>`).join("");

  productCount.textContent = visibleProducts.length === 1 ? "1 producto" : `${visibleProducts.length} productos`;
  emptyResults.hidden = visibleProducts.length > 0;
}

function setCategory(nextCategory) {
  category = nextCategory;
  for (const button of categoryButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }
  renderProducts();
}

function clampQuantity(value) {
  const quantity = Number(value);
  return Number.isSafeInteger(quantity) ? Math.min(quantityLimit, Math.max(1, quantity)) : 1;
}

function updateDraft(input, amount) {
  input.value = amount;
  drafts[input.dataset.quantityInput] = amount;
  input.previousElementSibling.disabled = amount === 1;
  input.nextElementSibling.disabled = amount === quantityLimit;
}

function editDraft(input) {
  if (/\D/.test(input.value)) input.value = drafts[input.dataset.quantityInput];
  if (input.value) {
    const quantity = clampQuantity(input.value);
    drafts[input.dataset.quantityInput] = quantity;
    input.previousElementSibling.disabled = quantity === 1;
    input.nextElementSibling.disabled = quantity === quantityLimit;
  }
}

function showDetails(product) {
  document.querySelector("#details-title").textContent = product.name;
  document.querySelector("#details-content").innerHTML = `
    <div class="details-layout">
      <div>
        <p>${escapeHtml(product.description)}</p>
        <dl class="specs">${Object.entries(product.specs).map(([name, value]) => `<div><dt>${escapeHtml(name)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
        ${product.source ? `<a class="primary-source" href="${escapeHtml(product.source)}" rel="noopener noreferrer" target="_blank">Consultar la ficha oficial de KZ</a>` : ""}
      </div>
      <div class="details-media">
        <div class="details-photo">${productPhoto(product, { eager: true })}</div>
        ${product.flyer ? `<details class="flyer">
          <summary>Ver flyer original</summary>
          <img src="${escapeHtml(product.flyer)}" alt="Flyer de AUDIO HUB para ${escapeHtml(product.name)}" loading="lazy" decoding="async">
        </details>` : ""}
      </div>
    </div>`;
  detailsDialog.showModal();
}

function renderComparison() {
  const compared = compareFields.map((field) => byId[field.value]);

  compareFields.forEach((field, index) => {
    for (const option of field.options) {
      option.disabled = option.value === compared[1 - index].id;
    }
  });

  const featureNames = [...new Set(compared.flatMap(product => Object.keys(product.specs)))];
  const rows = [
    ["Tipo", (product) => product.type],
    ["Precio actual", (product) => money(salePrice(product))],
    ...featureNames.map(feature => [feature, (product) => product.specs[feature] ?? "No aplica"]),
  ];

  document.querySelector("#compare-overview").hidden = !compared.some(product => product.id === "ae01");
  document.querySelector("#compare-content").innerHTML = `
    <table class="compare-table">
      <thead><tr><th scope="col">Detalle</th>${compared.map(product => `<th scope="col"><div class="compare-photo">${productPhoto(product, { decorative: true, eager: true })}</div>${escapeHtml(product.name)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([name, getValue]) => `<tr><th scope="row">${escapeHtml(name)}</th>${compared.map(product => `<td>${escapeHtml(getValue(product))}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
}

function showComparison() {
  if (products.length < 2) {
    announce("Necesitas dos productos para comparar.");
    return;
  }
  renderComparison();
  compareDialog.showModal();
}

function getOrderLines() {
  return products.filter(product => order[product.id]).map(product => ({
    product,
    quantity: order[product.id],
    subtotal: salePrice(product) * order[product.id],
  }));
}

function getOrderTotal(lines) {
  return lines.reduce((total, {subtotal}) => total + subtotal, 0);
}

function getOrderSummary(lines) {
  return [
    "AUDIO HUB · Resumen del pedido",
    ...lines.map(({product, quantity, subtotal}) => `${quantity} × ${product.name} a ${money(salePrice(product))} = ${money(subtotal)}`),
    `Total de productos: ${money(getOrderTotal(lines))}`,
  ].join("\n");
}

function getInstagramOrderMessage(lines) {
  return [
    "Hola, AUDIO HUB. Quiero confirmar este pedido:",
    getOrderSummary(lines),
    "¿Me indican cómo coordinar el pago?",
  ].join("\n\n");
}

function instagramDestination() {
  const usesMobileApp = navigator.userAgentData?.mobile ?? /Android|iPad|iPhone|iPod/.test(navigator.userAgent);
  return usesMobileApp ? instagramChat : instagramProfile;
}

function renderOrder() {
  const lines = getOrderLines();

  orderCount.textContent = priceFormat.format(lines.reduce((total, {quantity}) => total + quantity, 0));
  orderItems.innerHTML = lines.map(({product, quantity, subtotal}) => `
    <li class="order-item">
      <div class="order-photo">${productPhoto(product, { decorative: true, eager: true })}</div>
      <div class="order-product"><h3>${escapeHtml(product.name)}</h3><p>${money(salePrice(product))} por unidad</p>${stepper(product, "order", quantity)}</div>
      <div class="order-line-totals"><strong class="line-total">${money(subtotal)}</strong><button type="button" class="remove" data-action="remove" data-id="${product.id}" aria-label="Quitar ${escapeHtml(product.name)} del pedido">Quitar</button></div>
    </li>`).join("");
  orderEmpty.hidden = lines.length > 0;
  orderFooter.hidden = lines.length === 0;
  orderTotal.textContent = money(getOrderTotal(lines));
  checkoutButton.disabled = lines.length === 0;
  instagramContinue.hidden = true;
  copyFeedback.textContent = "";
  copyFallback.hidden = true;
  copyFallback.value = "";
}

function announce(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toastTimeout = setTimeout(() => { toast.textContent = ""; }, 3200);
}

function changeOrder(id, quantity) {
  if (quantity > 0) {
    order[id] = Math.min(quantityLimit, quantity);
  } else {
    delete order[id];
  }
  saveOrder();
  renderOrder();
}

function restoreOrderFocus(button) {
  const sameProduct = [...orderItems.querySelectorAll(`[data-id="${button.dataset.id}"]:enabled`)];
  const matching = sameProduct.find(candidate => candidate.dataset.action === button.dataset.action);
  const nextFocus = matching ?? sameProduct[0] ?? orderItems.querySelector("button:enabled");
  (nextFocus ?? orderDialog.querySelector(".close")).focus();
}

for (const button of categoryButtons) {
  button.addEventListener("click", () => setCategory(button.dataset.filter));
}
search.addEventListener("input", renderProducts);
grid.addEventListener("input", (event) => {
  if (event.target.matches("[data-quantity-input]")) editDraft(event.target);
});
grid.addEventListener("focusout", (event) => {
  const input = event.target;
  if (input.matches("[data-quantity-input]")) updateDraft(input, clampQuantity(input.value));
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const {action, id} = button.dataset;

  switch (action) {
    case "reset-filters":
      search.value = "";
      setCategory("all");
      search.focus();
      break;
    case "details":
      showDetails(byId[id]);
      break;
    case "compare":
      showComparison();
      break;
    case "order":
      orderDialog.showModal();
      break;
    case "draft-minus":
    case "draft-plus": {
      const input = grid.querySelector(`[data-quantity-input="${id}"]`);
      updateDraft(input, clampQuantity(drafts[id] + (action === "draft-plus" ? 1 : -1)));
      if (button.disabled) input.focus();
      break;
    }
    case "add": {
      const input = grid.querySelector(`[data-quantity-input="${id}"]`);
      const requested = clampQuantity(input.value);
      updateDraft(input, requested);
      const previous = order[id] ?? 0;
      changeOrder(id, previous + requested);
      const added = order[id] - previous;
      announce(added > 0 ? `Agregaste ${added} × ${byId[id].name} a tu pedido.` : "Alcanzaste el máximo de unidades de este producto.");
      break;
    }
    case "order-minus":
    case "order-plus":
    case "remove":
      changeOrder(id, action === "remove" ? 0 : order[id] + (action === "order-plus" ? 1 : -1));
      restoreOrderFocus(button);
      break;
  }

  if (button.hasAttribute("data-close")) button.closest("dialog").close();
});

for (const dialog of [detailsDialog, compareDialog, orderDialog]) {
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}

async function copyInstagramOrder() {
  const lines = getOrderLines();
  if (!lines.length) return false;

  const message = getInstagramOrderMessage(lines);
  try {
    await navigator.clipboard.writeText(message);
    copyFallback.hidden = true;
    copyFeedback.textContent = "Mensaje copiado. Pégalo en el chat de @audiohub0.";
    return true;
  } catch {
    copyFallback.value = message;
    copyFallback.hidden = false;
    copyFallback.focus();
    copyFallback.select();
    copyFeedback.textContent = "Copia el mensaje seleccionado y pégalo en Instagram.";
    return false;
  }
}

document.querySelector("#copy-order").addEventListener("click", copyInstagramOrder);
checkoutButton.addEventListener("click", async () => {
  const destination = instagramDestination();
  if (await copyInstagramOrder()) {
    window.location.assign(destination);
  } else {
    instagramContinue.href = destination;
    instagramContinue.hidden = false;
  }
});

try {
  const response = await fetch(catalogOrigin + "/api/catalog", { cache: "no-store" });
  if (!response.ok) throw new Error("No se pudo cargar el catálogo");
  ({ products } = await response.json());
  const priceSum = products.reduce((sum, product) => sum + product.price, 0);
  quantityLimit = Math.min(999_999_999_999, Math.floor(Number.MAX_SAFE_INTEGER / Math.max(priceSum, 1)));
  for (const product of products) {
    byId[product.id] = product;
    drafts[product.id] = 1;
  }
  for (const [index, field] of compareFields.entries()) {
    field.innerHTML = products.map(product => `<option value="${product.id}">${escapeHtml(product.name)}</option>`).join("");
    if (products[index]) field.value = products[index].id;
    field.addEventListener("change", renderComparison);
  }
  loadOrder();
  renderProducts();
  renderOrder();
} catch {
  productCount.textContent = "El catálogo no está disponible ahora. Recarga la página para volver a intentarlo.";
}
