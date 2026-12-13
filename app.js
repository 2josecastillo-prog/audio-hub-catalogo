const whatsappNumber = "";

const products = [
  {
    id: "edx",
    name: "KZ EDX Pro X",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 850,
    description: "Audífonos con cable desmontable y un driver dinámico por lado.",
    image: "img/edx.webp",
    alt: "Par de KZ EDX Pro X negros con cable",
    flyer: "img/flyer-edx.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-edx-pro-x.html",
    highlights: ["Driver dinámico", "3,5 mm", "Cable desmontable"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "1 dinámico por lado",
      "Respuesta en frecuencia": "20 Hz a 40 kHz",
      "Impedancia": "23 ± 3 Ω",
      "Sensibilidad": "108 ± 3 dB",
      "Longitud del cable": "120 ± 5 cm",
    },
  },
  {
    id: "ae01",
    name: "KZ AE01",
    category: "adapter",
    type: "Adaptador Bluetooth",
    price: 1950,
    description: "Ganchos Bluetooth con estuche de carga para IEM compatibles. Audífonos no incluidos.",
    image: "img/ae01.webp",
    alt: "Par de ganchos negros KZ AE01 con su estuche de carga abierto",
    flyer: "img/flyer-ae01.webp",
    source: "https://kz-audio.com/kz-ae01.html",
    highlights: ["Bluetooth 5.4", "Códec AAC", "≈20 h con estuche"],
    specs: {
      "Conexión": "Bluetooth 5.4",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Códec": "AAC",
      "Alcance Bluetooth": "Hasta 15 m según KZ",
      "Autonomía": "≈6 h por carga · ≈20 h con el estuche",
      "Batería": "50 mAh por gancho · 400 mAh en el estuche",
      "Micrófonos": "Doble micrófono con ENC para llamadas",
    },
  },
  {
    id: "castor",
    name: "KZ Castor",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 1350,
    description: "Dos drivers dinámicos y cuatro interruptores de ajuste. Versión negra con graves reforzados.",
    image: "img/castor.webp",
    alt: "Audífonos KZ Castor negros, versión de graves reforzados",
    flyer: "img/flyer-castor.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-castor.html",
    highlights: ["Doble driver dinámico", "Graves reforzados", "4 interruptores"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "2 dinámicos por lado (10 mm y 8 mm)",
      "Respuesta en frecuencia": "20 Hz a 40 kHz",
      "Impedancia": "16–20 Ω",
      "Sensibilidad": "103 ± 3 dB",
      "Longitud del cable": "120 ± 5 cm",
      "Ajuste de sonido": "4 interruptores de sintonía",
    },
  },
  {
    id: "gale",
    name: "KZ Gale",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 1650,
    description: "Monitor con cable desmontable y driver dinámico, diseñado para gaming.",
    image: "img/gale.webp",
    alt: "Audífonos KZ Gale con cable desmontable",
    flyer: "img/flyer-gale.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-gale.html",
    highlights: ["Gaming", "Driver dinámico", "3,5 mm"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "1 dinámico por lado",
      "Respuesta en frecuencia": "10 Hz a 20 kHz",
      "Impedancia": "24 Ω",
      "Sensibilidad": "107 dB/mW a 1 kHz",
      "Longitud del cable": "120 ± 5 cm",
    },
  },
  {
    id: "zsn-pro-x",
    name: "KZ ZSN Pro X",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 1650,
    description: "Monitor híbrido con driver dinámico y una armadura balanceada por lado.",
    image: "img/zsn-pro-x.webp",
    alt: "Audífonos KZ ZSN Pro X negros con cable",
    flyer: "img/flyer-zsn-pro-x.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-zsn-pro-x.html",
    highlights: ["Híbrido 1 DD + 1 BA", "25 Ω", "Cable desmontable"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "1 dinámico de 10 mm + 1 armadura balanceada por lado",
      "Respuesta en frecuencia": "7 Hz a 40 kHz",
      "Impedancia": "25 Ω",
      "Sensibilidad": "112 dB",
      "Longitud del cable": "125 ± 5 cm",
    },
  },
  {
    id: "castor-pro",
    name: "KZ Castor Pro",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 1750,
    description: "Dos drivers dinámicos de 10 mm y cuatro interruptores. Versión negra con graves reforzados.",
    image: "img/castor-pro.webp",
    alt: "Audífonos KZ Castor Pro negros, versión de graves reforzados",
    flyer: "img/flyer-castor-pro.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-castor-pro.html",
    highlights: ["Doble driver de 10 mm", "Graves reforzados", "4 interruptores"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "2 dinámicos de 10 mm por lado",
      "Respuesta en frecuencia": "20 Hz a 40 kHz",
      "Impedancia": "16–22 Ω",
      "Sensibilidad": "100–103 dB",
      "Longitud del cable": "120 ± 5 cm",
      "Ajuste de sonido": "4 interruptores de sintonía",
    },
  },
  {
    id: "zs10-pro-x",
    name: "KZ ZS10 Pro X",
    category: "iem",
    type: "Monitor intraaural (IEM)",
    price: 2650,
    description: "Monitor híbrido con un driver dinámico y cuatro armaduras balanceadas por lado.",
    image: "img/zs10-pro-x.webp",
    alt: "Audífonos KZ ZS10 Pro X con cable desmontable",
    flyer: "img/flyer-zs10-pro-x.webp",
    trimFlyer: true,
    source: "https://kz-audio.com/kz-zs10-pro-x.html",
    highlights: ["Híbrido 1 DD + 4 BA", "29 Ω", "Cable desmontable"],
    specs: {
      "Conexión": "Cable con conector de 3,5 mm",
      "Conector de los IEM": "2 pines de 0,75 mm",
      "Driver": "1 dinámico de 10 mm + 4 armaduras balanceadas por lado",
      "Respuesta en frecuencia": "20 Hz a 40 kHz",
      "Impedancia": "29 Ω",
      "Sensibilidad": "112 ± 3 dB",
      "Longitud del cable": "120 ± 5 cm",
    },
  },
];

const priceSum = products.reduce((sum, product) => sum + product.price, 0);
const quantityLimit = Math.min(999_999_999_999, Math.floor(Number.MAX_SAFE_INTEGER / priceSum));
const storageKey = "audio-hub-order-v1";
const priceFormat = new Intl.NumberFormat("es-ES", { useGrouping: "always" });
const money = (amount) => "RD$" + priceFormat.format(amount);
const byId = Object.fromEntries(products.map((product) => [product.id, product]));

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
const checkoutLink = document.querySelector("#checkout-link");
const checkoutNote = document.querySelector("#checkout-note");
const orderCount = document.querySelector(".order-count");
const copyFeedback = document.querySelector("#copy-feedback");
const copyFallback = document.querySelector("#order-copy-fallback");
const toast = document.querySelector("#toast");

let category = "all";
let toastTimeout;
const order = {};
const drafts = Object.fromEntries(products.map(({id}) => [id, 1]));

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
    ? `<input type="text" data-quantity-input="${product.id}" aria-label="Cantidad de ${product.name}" inputmode="numeric" maxlength="12" value="${value}">`
    : `<output aria-label="Cantidad de ${product.name}">${value}</output>`;
  return `
    <div class="qty" role="group" aria-label="Cantidad de ${product.name}">
      <button type="button" data-action="${context}-minus" data-id="${product.id}" aria-label="Reducir cantidad de ${product.name}" ${value <= 1 ? "disabled" : ""}>−</button>
      ${number}
      <button type="button" data-action="${context}-plus" data-id="${product.id}" aria-label="Aumentar cantidad de ${product.name}" ${value >= quantityLimit ? "disabled" : ""}>+</button>
    </div>`;
}

function renderProducts() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  const visibleProducts = products.filter((product) => {
    const searchable = normalize([product.name, product.type, product.description, ...product.highlights].join(" "));
    return (category === "all" || product.category === category) && terms.every(term => searchable.includes(term));
  });

  grid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card" aria-labelledby="title-${product.id}">
      <div class="product-visual product-visual-${product.id}">
        <img class="product-image" src="${product.image}" alt="${product.alt}" width="640" height="640" loading="lazy">
        <span class="category-tag">${product.type}</span>
      </div>
      <div class="product-body">
        <div class="product-title"><h3 id="title-${product.id}">${product.name}</h3><p class="price">${money(product.price)}</p></div>
        <p class="product-description">${product.description}</p>
        <ul class="highlights" aria-label="Características">${product.highlights.map(value => `<li>${value}</li>`).join("")}</ul>
        <button class="detail-button" data-action="details" data-id="${product.id}" type="button" aria-label="Ficha técnica de ${product.name}"><span>Ver ficha técnica</span></button>
        <div class="product-actions">
          ${stepper(product, "draft", drafts[product.id])}
          <button class="button button-dark" type="button" data-action="add" data-id="${product.id}" aria-label="Agregar ${product.name} al pedido"><span aria-hidden="true">+</span> Agregar al pedido</button>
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
        <p>${product.description}</p>
        <dl class="specs">${Object.entries(product.specs).map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>
        <a class="primary-source" href="${product.source}" rel="noopener noreferrer" target="_blank">Consultar la ficha oficial de KZ</a>
      </div>
      <figure class="flyer">
        <div class="${product.trimFlyer ? "flyer-crop" : ""}"><img src="${product.flyer}" alt="Flyer de AUDIO HUB para ${product.name}"></div>
        <figcaption>Flyer de AUDIO HUB</figcaption>
      </figure>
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
    ["Precio", (product) => money(product.price)],
    ...featureNames.map(feature => [feature, (product) => product.specs[feature] ?? "No aplica"]),
  ];

  document.querySelector("#compare-overview").hidden = !compared.some(product => product.id === "ae01");
  document.querySelector("#compare-content").innerHTML = `
    <table class="compare-table">
      <thead><tr><th scope="col">Característica</th>${compared.map(product => `<th scope="col"><img src="${product.image}" alt="">${product.name}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([name, getValue]) => `<tr><th scope="row">${name}</th>${compared.map(product => `<td>${getValue(product)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
}

for (const [index, field] of compareFields.entries()) {
  field.innerHTML = products.map(product => `<option value="${product.id}">${product.name}</option>`).join("");
  field.value = products[index].id;
  field.addEventListener("change", renderComparison);
}

function showComparison() {
  renderComparison();
  compareDialog.showModal();
}

function getOrderLines() {
  return products.filter(product => order[product.id]).map(product => ({
    product,
    quantity: order[product.id],
    subtotal: product.price * order[product.id],
  }));
}

function getOrderTotal(lines) {
  return lines.reduce((total, {subtotal}) => total + subtotal, 0);
}

function getOrderSummary(lines) {
  return [
    "AUDIO HUB · Resumen del pedido",
    ...lines.map(({product, quantity, subtotal}) => `${quantity} × ${product.name} a ${money(product.price)} = ${money(subtotal)}`),
    `Total de productos: ${money(getOrderTotal(lines))}`,
  ].join("\n");
}

function getWhatsAppUrl(lines) {
  if (!whatsappNumber || !lines.length) return null;

  const message = [
    "Hola, AUDIO HUB. Quiero confirmar este pedido:",
    getOrderSummary(lines),
    "¿Me indican cómo coordinar el pago?",
  ].join("\n\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderOrder() {
  const lines = getOrderLines();

  orderCount.textContent = priceFormat.format(lines.reduce((total, {quantity}) => total + quantity, 0));
  orderItems.innerHTML = lines.map(({product, quantity, subtotal}) => `
    <li class="order-item">
      <img src="${product.image}" alt="" width="62" height="62">
      <div><h3>${product.name}</h3><p>${money(product.price)} por unidad</p>${stepper(product, "order", quantity)}</div>
      <div><strong class="line-total">${money(subtotal)}</strong><button type="button" class="remove" data-action="remove" data-id="${product.id}" aria-label="Quitar ${product.name} del pedido">Quitar</button></div>
    </li>`).join("");
  orderEmpty.hidden = lines.length > 0;
  orderFooter.hidden = lines.length === 0;
  orderTotal.textContent = money(getOrderTotal(lines));
  const checkoutUrl = getWhatsAppUrl(lines);
  if (checkoutUrl) {
    checkoutLink.href = checkoutUrl;
    checkoutLink.removeAttribute("aria-disabled");
  } else {
    checkoutLink.removeAttribute("href");
    checkoutLink.setAttribute("aria-disabled", "true");
  }
  checkoutNote.textContent = whatsappNumber
    ? "Se abrirá WhatsApp con el pedido listo para que lo revises y lo envíes."
    : "WhatsApp de pedidos pendiente de configurar.";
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

document.querySelector("#copy-order").addEventListener("click", async () => {
  const text = getOrderSummary(getOrderLines());

  try {
    await navigator.clipboard.writeText(text);
    copyFallback.hidden = true;
    copyFeedback.textContent = "Resumen copiado.";
  } catch {
    copyFallback.value = text;
    copyFallback.hidden = false;
    copyFallback.focus();
    copyFallback.select();
    copyFeedback.textContent = "Puedes copiar el texto seleccionado.";
  }
});

loadOrder();
renderProducts();
renderOrder();
