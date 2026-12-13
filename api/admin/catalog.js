import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { isAdmin, privateJson, sameOrigin } from "../../lib/admin-auth.js";
import { readCatalog, saveProduct } from "../../lib/catalog-store.js";

const imageLimit = 2_500_000;
const forbidden = () => privateJson({ message: "Acceso de administrador requerido." }, 403);

export async function GET(request) {
  if (!isAdmin(request)) return forbidden();
  const { products } = await readCatalog();
  return privateJson({ products });
}

export async function PUT(request) {
  if (!isAdmin(request) || !sameOrigin(request)) return forbidden();
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return privateJson({ message: "Formato inválido." }, 415);
  }
  const result = await saveProduct(await request.json().catch(() => null));
  return privateJson(result, result.status);
}

export async function POST(request) {
  if (!isAdmin(request) || !sameOrigin(request)) return forbidden();
  if (Number(request.headers.get("content-length")) > imageLimit) return privateJson({ message: "La imagen supera 2,5 MB." }, 413);
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length > imageLimit) return privateJson({ message: "La imagen supera 2,5 MB." }, 413);
  const starts = (magic) => magic.every((byte, index) => bytes[index] === byte);
  const extension = starts([255,216,255]) ? "jpg"
    : starts([137,80,78,71,13,10,26,10]) ? "png"
    : starts([82,73,70,70]) && String.fromCharCode(...bytes.slice(8,12)) === "WEBP" ? "webp" : null;
  if (!extension) return privateJson({ message: "Selecciona una foto JPG, PNG o WebP." }, 415);
  const key = `${randomUUID()}.${extension}`;
  await put("catalog/photos/" + key, bytes, {
    access: "private", addRandomSuffix: false, contentType: extension === "jpg" ? "image/jpeg" : `image/${extension}`,
  });
  return privateJson({ image: `/api/photo/${key}` }, 201);
}
