import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const cookie = "__Host-audiohub-admin";
const ttlSeconds = 6 * 60 * 60;
const privateHeaders = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };

export function privateJson(value, status = 200) {
  return Response.json(value, { status, headers: privateHeaders });
}

export function privateHtml(html) {
  return new Response(html, { headers: { ...privateHeaders, "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
}

export function sameOrigin(request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

function signature(payload, secret) {
  return createHmac("sha256", secret).update("audio-hub-admin:" + payload).digest("base64url");
}

function digest(value) {
  return createHash("sha256").update(value).digest();
}

export function acceptsAccessCode(value) {
  const secret = process.env.CATALOG_ADMIN_ACCESS;
  return Boolean(secret && typeof value === "string" && timingSafeEqual(digest(value.trim()), digest(secret)));
}

export function isAdmin(request) {
  const secret = process.env.CATALOG_ADMIN_ACCESS;
  if (!secret) return false;
  const value = request.headers.get("cookie")?.split(/;\s*/).find(item => item.startsWith(cookie + "="))?.split("=")[1];
  const [expires, nonce, signed, extra] = (value ?? "").split(".");
  if (!signed || extra !== undefined || !/^\d{10}$/.test(expires) || !/^[a-f0-9]{32}$/.test(nonce)) return false;
  if (Number(expires) <= Math.floor(Date.now()/1000)) return false;
  return timingSafeEqual(digest(signed), digest(signature(expires + "." + nonce, secret)));
}

export function adminRedirect(signOut = false) {
  let value = "";
  if (!signOut) {
    const deadline = Math.floor(Date.now()/1000) + ttlSeconds;
    const payload = deadline + "." + randomBytes(16).toString("hex");
    value = payload + "." + signature(payload, process.env.CATALOG_ADMIN_ACCESS);
  }
  return new Response(null, { status: 303, headers: {
    ...privateHeaders,
    Location: "/admin",
    "Set-Cookie": `${cookie}=${value}; Max-Age=${signOut ? 0 : ttlSeconds}; Path=/; HttpOnly; Secure; SameSite=Strict`,
  } });
}
