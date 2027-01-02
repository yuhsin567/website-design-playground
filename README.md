# Fieldwork

Fieldwork is a static atlas of 100 completely standalone, bespoke websites, from `sites/001.html` through `sites/100.html`. Every page is designed around its own real-world scenario, visual identity, palette, and interactive web craft. The collection has no shared category templates.

## Browse the atlas

Open `index.html` directly or serve this folder with any static file server. Search across site names, scenes, styles, and techniques. Filter by mood and interactive craft, or choose Surprise me to jump into a preview. The Light and Obsidian controls change the gallery canvas while preserving each miniature's own palette.

Each catalog card links to its full standalone website. The older `example.html?id=1` through `example.html?id=100` URLs redirect to the corresponding numbered page.

## Architecture

- `DESIGN_MANIFEST.json` is the source of truth for the 100 site descriptions and design details.
- `data.js` contains a browser-ready copy of those manifest records so the catalog works over `file://` without a fetch request.
- `gallery.js` draws the atlas, filters the manifest data, and creates scene-specific SVG miniatures.
- `sites/001.html` through `sites/100.html` are independent pages with their own markup, styles, and interactions.

No build step is required. Google Fonts improve the gallery typography when online; system fallbacks keep it readable offline.
