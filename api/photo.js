import { get } from "@vercel/blob";
import { photoKey } from "../lib/catalog-schema.js";
import { readCatalog } from "../lib/catalog-store.js";
import { isAdmin } from "../lib/admin-auth.js";

export async function GET(request) {
  const key = new URL(request.url).searchParams.get("key");
  if (!key || !photoKey.test(key)) return new Response(null, { status: 404 });
  if (!isAdmin(request)) {
    const { products } = await readCatalog();
    if (!products.some(product => product.published && product.image === `/api/photo/${key}`)) return new Response(null, { status: 404 });
  }
  const file = await get("catalog/photos/" + key, { access: "private" });
  if (!file?.stream) return new Response(null, { status: 404 });
  return new Response(file.stream, { headers: {
    "Cache-Control": "private, no-store",
    "Content-Type": file.blob.contentType,
    "X-Content-Type-Options": "nosniff",
  } });
}
