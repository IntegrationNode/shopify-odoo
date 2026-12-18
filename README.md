# Odoo–Shopify Order Check — Website

Landing page, pricing, user guide, blog, changelog and privacy policy for the **Odoo–Shopify Order Check** Chrome
extension (read-only field-by-field order comparison between Odoo and Shopify), in 8 languages (en, es, fr, de, it,
pt, nl, pl). Served at `https://integrationnode.com/shopify-odoo/`.

Sibling of [Odoo Integration for Gmail](https://integrationnode.com/gmail-odoo/) and of the
[IntegrationNode hub](https://integrationnode.com/): all three are built with the design system
[`@integrationnode/ui`](https://github.com/IntegrationNode/integrationnode.github.io/tree/main/ui) (spec 037 of the
extension repo, like specs 122–125 of the Gmail extension).

## Build

Node 24 (`.nvmrc`).

```sh
npm install
npm run build          # builds dist/ and publishes it to the repo root (what GitHub Pages serves)
npm run dev            # rebuilds on save (the site and the package)
npm test               # invariants: URLs, <head>, JSON-LD, sitemap, links and utm_*, form fields, keys, changelog
npm run check:design   # the design harness of the package, in Docker (visual, system, robustness, contracts, performance)
```

- **Pages**: one file per page in `paginas/` (`ruta`, `meta`, `cuerpo`, `jsonld`…), built from the package's pieces.
  The header, footer and store links are in `sitio/marco.js`; the `<head>` additions (GA4) in `sitio/cabecera-head.js`;
  the plans in `sitio/planes.js`.
- **Texts**: `locales/<lang>.json`; every key exists in the 8 languages (test). A missing key stops the build.
- **Changelog**: `datos/historial.json` (newest first) plus its keys in `changelogPage.<key>.*` of the 8 locales. The
  release skill of the extension repo (step 4) adds a version there; no template is edited.
- **JSON-LD**: `datos/jsonld.json`, the blocks of each page as they were published before the rebuild (English in all
  languages; translating them belongs to the content spec).
- **Publish**: `npm run build` copies to the root what it builds and deletes only what it published the previous time
  (`.salida.json`). `robots.txt`, `favicon.png`, `assets/og-image.png`, `assets/data/cws-stats.json` and the site's
  scripts are sources, not build output.

## Screenshots

The five screenshots in `imagenes/` (`sh-pedido`, `sh-panel`, `sh-shopify`, `sh-desglose`, `sh-facturado`) are
**constructed**, not photographed (approved on 18-Dec-2026): HTML scenes with the panel's own styles and texts and Odoo
demo data, rendered at 2x. Their source and the script that regenerates them live in the extension's design repo
(`mail-client-extensions/docs/web/maquetas/paginas/shopify/escenas/`, `render.cjs`). If the panel changes, regenerate
them there and re-measure the Odoo column the hero covers (`CUBRE`). The build makes AVIF, WebP and PNG with their size.

Never use screenshots of the Gmail extension, and never real customer data.

## Changing the package during development

Until the package release is published, the site uses a `.tgz` of the package branch in `.paquete/` (ignored). After
touching `ui/` in the hub repo: `npm pack` again into `.paquete/`, `npm install ./.paquete/integrationnode-ui-<v>.tgz`
(rewrites the lock with the new integrity) and then the harness; otherwise `npm ci` inside the container fails.

## Developer

**OdooIntegrations Team** — odoointegrations.team@gmail.com

## License

Copyright © 2026 IntegrationNode. All rights reserved.

Not affiliated with Odoo S.A. or Shopify Inc.
