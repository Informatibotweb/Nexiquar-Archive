# Audit peso — Nexiquar Live Subtitles

- ZIP estensione: **232 KB** (Transformers.js incluso, ~868 KB non compresso).
- Primo avvio, una sola volta e poi in cache: runtime WASM ONNX +
  modello **Xenova/whisper-tiny dtype q8** (ordine di decine di MB, non GB)
  + pacchetto lingua del Translator di Chrome.
- Config attuale già la più leggera sensata: whisper-**tiny** multilingua
  (serve per il turco; tiny.en non va bene), quantizzazione **q8**, WASM,
  1 thread, blocchi da 6 s, una inferenza alla volta scartando i blocchi vecchi.
- Possibili alleggerimenti v1.1: dtype `q4` (download circa metà, precisione
  un po' minore da testare), blocchi da 4 s per meno latenza, greedy
  (num_beams=1) esplicito, VAD leggero per saltare il silenzio.
- Niente download da gigabyte: il totale primo avvio resta sotto ~100 MB stimati.
