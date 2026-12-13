import { readCatalog } from "../lib/catalog-store.js";

export async function GET() {
  try {
    const { products } = await readCatalog();
    return Response.json({ products: products.filter(item => item.published).map(({ revision, published, ...item }) => item) }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json({ message: "El catálogo no está disponible en este momento." }, { status: 503 });
  }
}
