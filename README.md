# Nexiquar Archive

Catalogo pubblico delle **sole app Nexiquar scaricabili**: app/tool da
scaricare, installare e avviare su un dispositivo.

**Regola di Ahmed:** niente siti web semplici e niente tool solo-web in
Nexiquar Archive. Esclusi quindi i siti monitorati (homepage, Store web,
Nexicloud, NexiAgent, Orbli, Creative Studio, Quar web, Nitidezza,
Visione DEV, ecc.), Scadenze, Capodanno, Compleanno, Ponti, Fattura Light,
Leggera e Nexiquar Account. Nexibot, Store, LinkLoopChat e Quar compaiono
solo nelle versioni app scaricabili.

Design chiaro Apple Liquid Glass, ricerca e filtro per categoria.
Catalogo attuale: **22 app scaricabili**.

## L'unico file da modificare: `site/catalog.js`

1. Apri `site/catalog.js` (anche a mano su GitHub).
2. Copia un blocco `{ ... }` e incollalo prima della `]` finale.
3. Cambia nome, icona, descrizione, versione, piattaforma, categoria.
4. Incolla in `downloadUrl` il link diretto archive.org, es.
   `https://archive.org/download/nexiquar-nome-app/nome-app.apk`
   e in `archiveUrl` la pagina `https://archive.org/details/nexiquar-nome-app`.
5. Commit: Netlify ripubblica e la card si aggiorna.

Se `downloadUrl` è vuoto, il sito mostra «Download in arrivo» e lo stato.

## Pubblicare tutto su archive.org

Checklist completa in `UPLOAD-CHECKLIST.md`, metadati in
`archive-org-manifest.json` (22 elementi, identifier `nexiquar-<id>`).

1. Ahmed accede una volta all'account Nexiquar di archive.org
   (mai password in chat).
2. Musa e Bangboo raccolgono ogni pacchetto, annunciano prima cosa
   caricano e controllano segreti/token/chiavi, licenze, dimensioni,
   nome e icona.
3. Upload su archive.org con nome e icona; copia del link diretto in
   `site/catalog.js`; commit e verifica della card live.
4. Annuncio dopo ogni upload/deploy con esito e link.

⚠️ Controlli speciali prima di qualsiasi upload:
- **LinkLoopChat**: verificare credenziali/token incorporati.
- **HyperOS 4 Launcher** e **Nexiquar Gaming**: verificare licenze/asset Xiaomi.
- Quar AI nativa / ChatAI: verificare chiavi API incorporate.
- Nexiquar Web Apps: confermare che sia un'app scaricabile; se è solo web,
  va rimossa dal catalogo.
- Mai caricare i file originali di Nexiquar Account (segreti).

## Estensione senza Chrome Web Store

Nexiquar Live Subtitles si usa gratis e in privato senza Web Store:
scarica lo ZIP (232 KB), estrailo, `chrome://extensions` → Modalità
sviluppatore → «Carica estensione non pacchettizzata». Aggiornamenti manuali
riscaricando lo ZIP da Nexiquar Archive.

## Pubblicazione sito (prossimi passi, non ancora fatta)

1. Nuovo repository GitHub con questa cartella (`site/` = publish directory).
2. Nuovo sito Netlify collegato, nome facile: `nexiquararchive`.
3. Disattiva badge Netlify, verifica live, aggiungi al monitoraggio NX.
