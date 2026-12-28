// Service worker do Carga Control.
// Objetivo: o app abrir como app instalado e carregar rápido.
// Os DADOS (login, exercícios, registros) nunca ficam em cache: sempre vêm da API.
const CACHE = 'carga-control-v1';
const ARQUIVOS = ['/', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

// ao ativar, apaga caches de versões antigas
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);

  // só mexe em GET do próprio site; API e outros sites passam direto pela rede
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (/^\/(user|exercicio|registro)(\/|$)/.test(url.pathname)) return;

  // a página: tenta a rede primeiro (pra pegar atualizações) e usa o cache se estiver sem sinal
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copia = res.clone(); caches.open(CACHE).then(c => c.put('/', copia)); return res; })
        .catch(() => caches.match('/'))
    );
    return;
  }

  // ícones e demais arquivos: usa o cache e atualiza em segundo plano
  e.respondWith(
    caches.match(req).then(emCache => {
      const rede = fetch(req).then(res => {
        if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
        return res;
      }).catch(() => emCache);
      return emCache || rede;
    })
  );
});
