import { z } from "zod";
import seed from "./catalog-seed.json" with { type: "json" };

const categories = {
  iem: "Monitor intraaural (IEM)",
  adapter: "Adaptador Bluetooth",
  accessory: "Accesorio",
};

export const photoKey = /^[a-f0-9-]{36}\.(?:webp|png|jpg)$/;
const imagePath = /^\/api\/photo\/[a-f0-9-]{36}\.(?:webp|png|jpg)$/;
const seedFiles = new Set(seed.map(product => product.image));

export const productInput = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,48}$/).nullable(),
  revision: z.number().int().min(0).max(2 ** 31 - 1),
  name: z.string().trim().min(1).max(90),
  category: z.enum(["iem", "adapter", "accessory"]),
  price: z.number().int().min(1).max(99999999),
  offerPrice: z.number().int().min(1).max(99999999).nullable(),
  description: z.string().trim().min(1).max(600),
  image: z.string().max(110).refine(value => !value || seedFiles.has(value) || imagePath.test(value)),
  published: z.boolean(),
  highlights: z.array(z.string().trim().min(1).max(50)).max(5),
  specs: z.array(z.tuple([z.string().trim().min(1).max(70), z.string().trim().min(1).max(180)])).max(20),
}).refine(product => product.offerPrice === null || product.offerPrice < product.price, {
  message: "El precio de oferta debe ser menor que el precio regular.",
  path: ["offerPrice"],
});

export { categories, seed };
