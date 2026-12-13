const endpoint = "/api/admin/catalog";
const form = document.querySelector("#product-form");
const fields = document.querySelector("#product-fields");
const createButton = document.querySelector("#add-product");
const list = document.querySelector("#admin-products");
const heading = document.querySelector("#edit-title");
const status = document.querySelector("#admin-status");
const photo = document.querySelector("#photo-preview");
let products = [];
let selected = null;
let previewUrl = null;
let saving = false;

async function request(options) {
  const response = await fetch(endpoint, options);
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message ?? "No se pudo completar la operación. Inténtalo de nuevo.");
  return result;
}

function showPhoto(url) {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = url?.startsWith("blob:") ? url : null;
  photo.hidden = !url;
  if (url) photo.src = new URL(url, location.origin).href;
  else photo.removeAttribute("src");
}

function edit(product, clearStatus = true) {
  if (saving && clearStatus) return;
  selected = product;
  form.reset();
  heading.textContent = product?.name ?? "Nuevo producto";
  if (clearStatus) status.textContent = "";
  if (product) {
    for (const name of ["name", "category", "price", "offerPrice", "description"]) {
      form.elements[name].value = product[name] ?? "";
    }
    form.elements.highlights.value = product.highlights.join("\n");
    form.elements.specs.value = Object.entries(product.specs).map(([name,value]) => `${name}: ${value}`).join("\n");
    form.elements.published.checked = product.published;
  }
  showPhoto(product?.image);
  for (const button of list.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.id === product?.id));
  }
}

function renderList() {
  list.replaceChildren(...products.map(product => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    const label = document.createElement("strong");
    const detail = document.createElement("span");
    button.type = "button";
    button.dataset.id = product.id;
    button.setAttribute("aria-pressed", String(selected?.id === product.id));
    label.textContent = product.name;
    detail.textContent = [product.published ? "Visible" : "Oculto", product.offerPrice ? "En oferta" : ""].filter(Boolean).join(" · ");
    button.append(label, detail);
    button.addEventListener("click", () => edit(product));
    row.append(button);
    return row;
  }));
}

const lines = value => value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

form.elements.photo.addEventListener("change", () => {
  const file = form.elements.photo.files[0];
  showPhoto(file ? URL.createObjectURL(file) : selected?.image);
});

createButton.addEventListener("click", () => {
  edit(null);
  form.elements.name.focus();
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(form);
  const file = data.get("photo");
  const offerPrice = data.get("offerPrice") ? Number(data.get("offerPrice")) : null;
  const price = Number(data.get("price"));
  if (offerPrice !== null && offerPrice >= price) {
    status.textContent = "El precio de oferta debe ser menor que el precio regular.";
    form.elements.offerPrice.focus();
    return;
  }
  const specs = lines(data.get("specs")).map(line => {
    const colon = line.indexOf(":");
    return [line.slice(0,colon).trim(), line.slice(colon+1).trim()];
  });
  if (specs.some(([name, value]) => !name || !value) || lines(data.get("specs")).some(line => !line.includes(":"))) {
    status.textContent = "Separa el nombre y el valor de cada especificación con dos puntos.";
    return;
  }
  if (file?.size > 2_500_000) {
    status.textContent = "Selecciona una foto de hasta 2,5 MB.";
    return;
  }

  saving = true;
  fields.disabled = true;
  createButton.disabled = true;
  status.textContent = "Guardando producto…";
  try {
    const image = file?.size
      ? (await request({ method: "POST", body: file })).image
      : selected?.image ?? "";
    const { product } = await request({
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: selected?.id ?? null,
        revision: selected?.revision ?? 0,
        name: data.get("name"),
        category: data.get("category"),
        description: data.get("description"),
        price, offerPrice, image, specs,
        highlights: lines(data.get("highlights")),
        published: data.has("published"),
      }),
    });
    products = products.some(item => item.id === product.id)
      ? products.map(item => item.id === product.id ? product : item)
      : [...products, product];
    edit(product, false);
    renderList();
    status.textContent = product.published ? "Producto guardado y visible en el catálogo." : "Producto guardado y oculto del catálogo.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    saving = false;
    createButton.disabled = false;
    fields.disabled = false;
  }
});

try {
  ({ products } = await request());
  renderList();
  edit(products[0] ?? null);
  fields.disabled = false;
  createButton.disabled = false;
} catch (error) {
  status.textContent = error.message;
}
