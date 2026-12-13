import { adminPanel } from "../lib/admin-panel.js";
import { acceptsAccessCode, adminRedirect, isAdmin, privateHtml, privateJson, sameOrigin } from "../lib/admin-auth.js";

function page(content) {
  return privateHtml(`<!doctype html><html lang="es-DO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Administración | AUDIO HUB</title><link rel="icon" href="/img/audio-hub.webp"><link rel="stylesheet" href="/styles.css"></head><body>${content}</body></html>`);
}

function login(error = false) {
  return page(`<main class="shell admin-page"><section class="admin-card admin-signin"><p class="admin-brand">AUDIO HUB</p><h1>Acceso de administrador</h1>
    ${error ? '<p role="alert" class="login-error">La clave de acceso es incorrecta.</p>' : ""}
    <form action="/admin" method="post">
      <div class="admin-fields"><label class="admin-wide">Clave de acceso<input name="code" type="password" required maxlength="80" autocomplete="current-password"></label></div>
      <button class="button button-dark" type="submit">Iniciar sesión</button>
      <a class="button button-outline" href="/">Ver catálogo</a>
    </form></section></main>`);
}

export function GET(request) {
  return isAdmin(request) ? page(adminPanel) : login();
}

export async function POST(request) {
  if (!sameOrigin(request)) return privateJson({ message: "Solicitud no autorizada." }, 403);
  if (Number(request.headers.get("content-length")) > 4096) return privateJson({ message: "Solicitud inválida." }, 413);
  const fields = await request.formData().catch(() => null);
  if (fields?.get("action") === "logout") return adminRedirect(true);
  return acceptsAccessCode(fields?.get("code")) ? adminRedirect() : login(true);
}
