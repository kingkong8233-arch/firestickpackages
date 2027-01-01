# Firestick Packages Store

A rebuild of firestickpackagesstore.uk in **Next.js (App Router)** with a
**Three.js** interactive 3D hero (TV + Fire Stick + remote).

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm start
```

## Change the phone number / email

Edit **one file**: `config/site.js`

- `phoneDisplay` — the number shown on the page, e.g. `+44 7700 900123`
- `whatsappNumber` — digits only, international format, e.g. `447700900123`
  (all WhatsApp buttons use this automatically)
- `email` — the contact email shown on the page

Until the real values are added, the site shows `[NEW NUMBER]` / `[NEW EMAIL]`
placeholders and WhatsApp buttons display a "coming soon" notice.
