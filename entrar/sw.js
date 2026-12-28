// Notare: permite instalar o app e mostra um aviso quando o aparelho está sem internet.
// Nada do sistema fica guardado aqui: aulas, notas e senhas vêm sempre da internet.
var SEM_INTERNET = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sem internet · Notare</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#F6F5F2;color:#111;font-family:system-ui,sans-serif;text-align:center}div{padding:24px;max-width:340px}h1{font-size:24px;margin:0 0 8px}p{color:#5E5C57;line-height:1.5;margin:0 0 22px}button{width:100%;min-height:48px;border:0;border-radius:10px;background:#111;color:#fff;font-size:16px;font-weight:600}</style></head><body><div><h1>Sem internet</h1><p>A Notare precisa de conexão para abrir. Confira o Wi-Fi ou os dados móveis e tente de novo.</p><button onclick="location.reload()">Tentar de novo</button></div></body></html>';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (ev) { ev.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (ev) {
  if (ev.request.mode !== 'navigate') return;
  ev.respondWith(fetch(ev.request).catch(function () {
    return new Response(SEM_INTERNET, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
