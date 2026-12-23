// Service Worker per a la Rutina de Gimnàs — funcionament offline
// V25 · fase 8, lot 3 (23/12/2026): cau v41 perquè l'iPhone agafi els pesos reals per màquina i gimnàs (cap pes inventat, pregunta el següent i el recorda)
// V25 · fase 8, lot 2 (22/12/2026): cau v40 perquè l'iPhone agafi la pantalla de registre nova (pes als abdominals, presa amb dibuix, nota sempre visible, esforç d'un toc, barra recta i màquina de bíceps, barra de descans que no tapa) i les correccions proposades a Ajustos
// V25 · fase 8, lot 1 (22/12/2026): cau v39 perquè l'iPhone agafi les dades segures (la data no canvia sola, paperera, avisos), la sessió lliure (repetir-la, «Avui no el faig», «Acaba la sessió») i les anotacions de la sessió
// V25 · fase 7, lot 8 (04/12/2026): cau v38 perquè l'iPhone agafi la torre B real (2,5 → 50, sense Power Mode), el Lat Pulldown a la torre B, cap pes de politja que no existeixi i la versió visible a Ajustos
// V25 · fase 7, lot 7 (01/12/2026): cau v37 perquè l'iPhone agafi dos canvis de la proposta: la primera sessió amb el model nou també puja si arribes al màxim del rang; amb empat de pesos, el més alt que arriba al mínim
// V25 · fase 7, lot 6 (01/12/2026): cau v36 perquè l'iPhone agafi els pesos reals de les dues politges juntes (sistema A): ja no proposa 6,25, 8,75, 11,25, 13,75 ni 16,25
// V25 · fase 7, lot 5 (30/11/2026): cau v35 perquè l'iPhone agafi la capçalera compacta (sèrie 1 més amunt), les reps suggerides en contorn, la fila feta més suau i la sèrie «omesa» (només a la pantalla)
// V25 · fase 7, lot 4 (30/11/2026): cau v34 perquè l'iPhone agafi la funció de cada exercici (línia sota el títol: compost o aïllament i músculs; prioritat i «per què és aquí» dins «Fitxa»); textos fixos, res es desa
// V25 · fase 7, lot 3 (30/11/2026): cau v33 perquè l'iPhone agafi l'estimació de pes per a variants i exercicis sense historial (una línia grisa; no s'escriu mai sola)
// V25 · fase 7, lot 2b (30/11/2026): cau v32 perquè l'iPhone agafi el full de tipus nou, més petit (quadre de diàleg centrat)
// V25 · fase 7, lot 2 (30/11/2026): cau v31 perquè l'iPhone agafi l'index.html nou (tipus de sèrie unificat: full de tipus amb abast, edició en bloc, Power Mode sense interruptor, «Escalfament» com a nom únic; les sèries amb tècnica compten per a la proposta)
// V25 · fase 7, lot 1 (30/11/2026): cau v30 perquè l'iPhone agafi l'index.html nou (avís en canviar de variant amb sèries desades, descàrrega amb el pes més prudent, «Què has fet» mostra la variant triada)
// V25 · fase 6, lot 2 (26/11/2026): cau v29 perquè l'iPhone agafi la icona nova (manuella ascendent), el favicon i el manifest nous; les icones entren a la cau offline
// V25 · fase 5, lot 3 (26/11/2026): cau v28 perquè l'iPhone agafi l'index.html nou (comparació de variants a «Progrés»)
// V25 · fase 6, lot 1 (26/11/2026): cau v27 perquè l'iPhone agafi l'index.html nou (mapa de músculs a la fitxa, amb tres tons d'intensitat)
// V25 · fase 5, lot 2 (26/11/2026): cau v26 perquè l'iPhone agafi l'index.html nou (resum del cicle amb el volum per grup muscular)
// V25 · fase 5, lot 1 (26/11/2026): cau v25; l'index.html ara es demana primer a la xarxa (màxim 4 s) i, sense connexió, surt de la cau; restauració de còpia amb fusió
// V25 · fase 4, lot 4 (26/11/2026): cau v24 perquè l'iPhone agafi l'index.html nou (shrugs amb barra de 20 kg + discos)
// V25 · fase 4, lot 3 (26/11/2026): cau v23 perquè l'iPhone agafi l'index.html nou (bíceps a politja com a opció)
// V25 · fase 4, lot 2 (26/11/2026): cau v22 perquè l'iPhone agafi l'index.html nou (descàrrega manual i suggerida)
// V25 · fase 4, lot 1 (26/11/2026): cau v21 perquè l'iPhone agafi l'index.html nou (TC-07c Knee tuck al banc)
// V25 · fase 3, lot 2 (26/11/2026): cau v20 perquè l'iPhone agafi l'index.html nou («Ocupada → més tard»)
// V25 · fase 3, lot 1 (26/11/2026): cau v19 perquè l'iPhone agafi l'index.html nou (pips 3-2-1, interruptor de so, tipus d'àudio, reinici del descans)
// V25 · fase 2, ajust C-02b (26/11/2026): cau v18 perquè l'iPhone agafi l'index.html nou (perfil de barra de 20 kg + discos)
// V25 · fase 2 (25/11/2026): cau v17 perquè l'iPhone agafi l'index.html nou (proposta PUJA/MANTÉN/BAIXA, escalfament suggerit, ajust dins la sessió)
// V25 · fase 1 (25/11/2026): cau v16 perquè l'iPhone agafi l'index.html nou (variants, Power Mode, perfils d'equip)
// LOT 25 (16/11/2026): cau v15 per al redisseny «Placa»; l’iPhone ha d’agafar l’index.html nou
// LOT 9 (13/11/2026): nova versió de la cau perquè l'iPhone agafi l'index.html nou
const CACHE_NAME = "rutina-gimnas-v41";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-192.png",
  "./icon-maskable-512.png",
  "./favicon-32.png",
  "./favicon.ico"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Afegim cada fitxer per separat: si algun no existeix (p.ex. "./"
      // si no hi ha index.html), no volem que falli tota la instal·lació.
      return Promise.all(
        APP_SHELL.map((url) =>
          cache.add(url).catch(() => {
            /* ignorem els que no es puguin desar */
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Estratègia: cache-first amb actualització en segon pla (stale-while-revalidate)
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Fase 5: la pàgina (index.html o l'arrel) es demana primer a la xarxa, perquè una versió nova arribi a la primera obertura amb connexió.
  // Si la xarxa triga més de 4 s o no hi és, surt la còpia de la cau; la descàrrega continua i la deixa desada per a la propera vegada.
  const u = new URL(event.request.url);
  if (event.request.mode === "navigate" || (u.origin === self.location.origin && /\/(index\.html)?$/.test(u.pathname))) {
    const net = fetch(event.request).then((response) => {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    });
    const limit = new Promise((_, reject) => setTimeout(() => reject(new Error("lent")), 4000));
    event.respondWith(
      Promise.race([net, limit]).catch(() =>
        caches.match(event.request)
          .then((c) => c || caches.match("./index.html"))
          .then((c) => c || net)
      )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached); // sense connexió: ens quedem amb la còpia en cau

      return cached || networkFetch;
    })
  );
});
