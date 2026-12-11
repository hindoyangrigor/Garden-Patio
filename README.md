# Garden & Patio (AYGİN) · Interactive Commerce Portfolio Demo

Garden & Patio is an **interactive, browser-only portfolio demonstration** of a garden and outdoor-living storefront. The demo uses a fictional catalog and does **not** require an external backend.

## Live Demo

**GitHub Pages deployment pending.** The intended site address is [Garden & Patio Demo](https://hindoyangrigor.github.io/Garden-Patio/). **This link has not yet been verified as publicly working** and should not be advertised as live until Pages is enabled and checked.

## Free Portfolio Demo

Explore **23 fictional products** in **Armenian, English and Russian**:

- Browse products, category filters, localized search and price sorting.
- View product details and image galleries.
- Add and remove cart items, adjust quantities and see calculated totals and delivery fees.
- Submit a **simulated** checkout with no payment and no customer personal details.
- Generate a demo order reference; track or cancel the sample order in the same browser tab.
- Inspect the sample catalog in a **read-only** admin view.
- Use the responsive interface on desktop and mobile devices.

**Technical implementation:** `index.html`, `styles.css` and `app.js` provide the storefront; `storefront.js` contains catalog filtering and cart calculations; `i18n.js` provides translations; `catalog.json` and `media/` contain fictional sample content. The demo uses relative file paths and hash-based navigation so it can be served under a GitHub Pages repository subpath. No build tool or package installation is required.

## Free Demo vs. Commercial Full-Stack

| Capability | Free browser demo | Separately licensed Full-Stack |
| --- | --- | --- |
| Sample catalog, search, gallery, cart and totals | Interactive, simulated | Available for professional evaluation |
| Checkout and order tracking | In-browser simulation only | Backend-backed implementation available on request |
| Order persistence | Browser-tab session only | Server-side storage available on request |
| Admin console | Read-only sample catalog | Editable administration available on request |
| Payments, real orders and customer services | **Not provided** | Deployment scope and integrations require separate agreement |
| Source and deployment instructions | Public static demonstration only | Provided under a separate commercial agreement |

**Important limitations:** No real orders are accepted, no money is charged, and no actual payment, shipping, authentication or server-side service is running on GitHub Pages. Sample order data remains in the current browser tab; cart and language preferences may persist locally in the browser. The public demo is **not** a production storefront.

## Professional Evaluation and Commercial Enquiries

The full-stack implementation is available upon request for professional evaluation, commercial licensing, and custom development tailored to your business requirements.

Contact: [hindoyangrigor@gmail.com](mailto:hindoyangrigor@gmail.com)

## Run Locally

Start a static file server from the repository root:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Open [http://127.0.0.1:8080/](http://127.0.0.1:8080/). Do not open `index.html` with a `file://` URL; the catalog is loaded using `fetch`.

## GitHub Pages Publishing

In **Settings → Pages**, choose **Deploy from a branch** and set **Branch: `main`**, **Folder: `/ (root)`**. The `.nojekyll` file disables unwanted Jekyll processing. Once deployed, validate the public site at `https://hindoyangrigor.github.io/Garden-Patio/` on desktop and mobile before considering the demo live.

## Notices and Rights

See [DEMO-NOTICE.md](DEMO-NOTICE.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Viewing the public demo does **not** include a license to commercially reuse a Full-Stack implementation. Commercial usage rights must be agreed separately; this README does not change the project's existing licensing terms.
