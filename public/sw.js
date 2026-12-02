// The fallback ships with the worker. No visited pages, form data or external requests are cached.
const offlinePage = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#63432F"><title>Offline | Srishty Interiors</title>
<style>
*{box-sizing:border-box}body{margin:0;display:grid;align-content:center;min-height:100vh;min-height:100svh;background:#F5F0E7;color:#202020;font:1rem/1.6 system-ui;padding:max(24px,env(safe-area-inset-left))}
main{width:min(100%,26rem);margin:auto}strong{color:#63432F}h1{font:2.25rem/1.15 Georgia,serif}button,a{display:inline-block;padding:12px;color:#63432F;font:inherit}button{border:0;border-radius:4px;background:#63432F;color:#F5F0E7;cursor:pointer}
</style></head><body><main><strong>Srishty Interiors</strong><h1>You’re offline</h1>
<p>Reconnect to explore our furniture and interiors. You can also reach us by phone.</p>
<button onclick="location.reload()">Try again</button> <a href="tel:+918547205939">Call Srishty</a></main>
<script>let pending = false;
async function reconnect() {
  if (pending || document.hidden || !navigator.onLine) return;
  pending = true;
  try {
    const response = await fetch(location.pathname, { method: "HEAD", cache: "no-store" });
    if (response.ok) { setTimeout(() => location.reload(), 350); return; }
  } catch { /* The connection may still be coming back. */ }
  pending = false;
}
window.addEventListener("online", reconnect);
window.addEventListener("pageshow", reconnect);
document.addEventListener("visibilitychange", reconnect);
// Some browsers resume an already-online offline page without firing an online event.
setInterval(reconnect, 5000);
</script></body></html>`;

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate" ||
      new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(fetch(request).catch(() => new Response(offlinePage, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  })));
});
