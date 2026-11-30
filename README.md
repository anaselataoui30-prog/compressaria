# LitePress Tools — Modular File Compressor Suite

## How to Add Any New Compressor Tool (30 Seconds)
1. Create your new HTML page inside `tools/` (for example: `tools/pdf-compressor.html`).
2. Open `assets/tools-registry.js` and add one object to `TOOLS_REGISTRY` (or change an existing `"soon"` item to `"live"` and set its `url`).
3. `index.html` automatically creates the card, search tags, and category tab!
4. Add the new URL to `sitemap.xml` so Google indexes it.

## Before Going Live
- Replace `https://YOUR-DOMAIN.pages.dev` in `index.html`, `tools/*.html`, `robots.txt`, and `sitemap.xml` with your real live URL.
- Change `counterNamespace` in `assets/tools-registry.js` to a unique name for your site's visitor counter.
