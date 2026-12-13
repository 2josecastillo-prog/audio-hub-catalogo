import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { categories, productInput, seed } from "./catalog-schema.js";

const catalogFile = "catalog/current.json";
const originals = seed.map(product => ({ ...product, revision: 0, offerPrice: null, published: true }));
const conflict = { status: 409, message: "El catálogo cambió. Recarga el panel y vuelve a intentarlo." };

export async function readCatalog() {
  const found = await get(catalogFile, { access: "private", useCache: false });
  if (!found) return { products: originals, etag: null };
  const products = await new Response(found.stream).json();
  return { products, etag: found.blob.etag };
}

export async function saveProduct(value) {
  const parsed = productInput.safeParse(value);
  if (!parsed.success) {
    return { status: 400, message: parsed.error.issues.some(issue => issue.path[0] === "offerPrice")
      ? "El precio de oferta debe ser menor que el precio regular."
      : "Revisa el nombre, los precios y los campos del producto." };
  }

  const { id, revision, specs, ...fields } = parsed.data;
  const { products, etag } = await readCatalog();
  const previous = products.find(product => product.id === id);
  if (id && previous?.revision !== revision) return conflict;
  const product = {
    ...previous,
    ...fields,
    id: id ?? randomUUID(),
    revision: revision + 1,
    type: categories[fields.category],
    alt: fields.name,
    specs: Object.fromEntries(specs),
  };
  const next = id
    ? products.map(item => item.id === id ? product : item)
    : [...products, product];

  try {
    await put(catalogFile, JSON.stringify(next), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: Boolean(etag),
      ...(etag ? { ifMatch: etag } : {}),
    });
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError || (!etag && /already exists/i.test(error.message))) return conflict;
    throw error;
  }
  return { status: 200, product };
}
