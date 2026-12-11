# Garden & Patio · Commerce Portfolio Demo

Garden & Patio is a static portfolio demo of a garden storefront. Explore **23 fictional products** in Armenian, English or Russian. Try category filters, localized search, product galleries, cart quantities and simulated checkout with tracking and cancellation. The catalog admin is read-only. The demo collects no personal customer details, charges no money and stores sample orders in the current browser tab.

## Run and publish

Preview locally from this directory with `python -m http.server 8080 --bind 127.0.0.1` and open **http://127.0.0.1:8080**.

For GitHub Pages, upload these files at the repository root, including `.nojekyll`. Enable **Settings → Pages → Deploy from a branch → / (root)**. The static app works under the repository URL subpath. Add the actual Live Demo URL to this README after GitHub gives you the address.

## Implementation

`app.js` renders the hash-routed storefront. `storefront.js` handles catalog search, cart validation and totals. `i18n.js` supplies the three languages, and `catalog.json` and `media/` hold the example content. There is no package installation or build step for this ZIP.

See [DEMO-NOTICE.md](DEMO-NOTICE.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The separately licensed Full-Stack source is offered at USD 20 per month for one project. It includes order storage, an editable admin console and deployment instructions. Contact the repository owner for purchase details.
