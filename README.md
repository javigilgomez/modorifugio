# Modo Rifugio

Sito statico in italiano sulla preparazione alle emergenze: [modorifugio.it](https://modorifugio.it).

Stack: [Astro](https://astro.build) + MDX, solo statico. Si può pubblicare su Cloudflare Pages (collega il repository; per lo sviluppo in locale non serve un account).

## Come è organizzato

Le informazioni si dividono in **prima** e **quando succede**, sul modello di [ready.gov](https://www.ready.gov) e [theprepared.com](https://theprepared.com).

| Sezione | URL | Cos’è |
| --- | --- | --- |
| **The Playbook** | `/playbook/` | Cosa fare **mentre sta succedendo**: piani per tipo di evento, con scena iniziale, checklist per fasi e PDF A4. Include l’eruzione vulcanica. |
| **Preparati** | `/preparati/` | Cosa avere **prima**. 12 categorie, ognuna con livello **Base** (`/preparati/<cat>/`), **Avanzato** (`/preparati/<cat>/avanzato/`) e **Prepper**. Anche per rischio: `/preparati/rischio/<evento>/`. |
| **Inizia qui** | `/inizia-qui/` | Onboarding: kit in un pomeriggio, kit 72 ore dell’UE, test «Che livello sei?». |
| **Indispensabili** | `/indispensabili/` | L’attrezzatura concreta (torcia, radio, power bank…). |
| **Strumenti** | `/strumenti/` | Calcolatori di acqua/cibo e di batteria. |
| **Download** | `/download/` | Tutti i PDF (playbook, checklist, kit base blackout, pack completo). |

## Sviluppo

```bash
npm install
npm run dev
npm run build        # genera il sito, i PDF e le immagini OG
```

## Configurazione (prima di pubblicare)

Tutto ciò che va cambiato quando si creano gli account è in `src/data/site.ts`:

- `AMAZON_TAG` — ora `modorifugio-21` (placeholder finché Amazon non approva l’account). I link vanno a amazon.it.
- `ANALYTICS` — lo script gtag resta, ma l’ID è vuoto e `enabled` è `false` finché non c’è un ID GA4.
- `NEWSLETTER` — fornitore da definire.
- `OWNER.email` — `ciao@modorifugio.it`. Nessun telefono né indirizzo sul sito (scelta di privacy).

Palette e token in `src/styles/tokens.css` (sincronizzabili con `../brand/` tramite `scripts/sync-brand.sh`).

Link Amazon: scheda diretta `/dp/ASIN` con il tag di affiliazione solo se l’ASIN è stato verificato su amazon.it (pagina esistente, disponibile, buone recensioni); altrimenti si usa la ricerca.

## Tarjetas Open Graph por pagina

- Cada pagina indexable tiene su tarjeta 1200x630 en public/og/<ruta-con-guiones>.png (Base.astro la usa si existe; si no, la prop image o /og/default.png).
- Tras anadir o retitular paginas: npm run build:site && python3 scripts/gen-og.py && npm run build:site (usa fuentes del sistema Bricolage Grotesque + Inter; registro en scripts/og-manifest.json). Playbooks, categorias y default.png los sigue generando scripts/postbuild.mjs.
