# AceFluent Hub

One page with every tool the AceFluent team uses: the app, the website, the cost calculator, sales (Cal.com, leads sheet), planning (Trello, Drive), finance (budget and invoice sheets, GST, income tax, MCA) and cloud (GitHub, AWS, AssemblyAI).

Static page. No build step, no server, no dependencies. Open `index.html` in a browser.

## Add or change a link

All links are in `js/links.js`, grouped by section. Each link has `id`, `name`, `desc` and `url`.

- To add a tool, add a line to the right group and push.
- If a link is not known yet, leave `url: ""`. The card shows an **Add link** box. A link typed there is saved only in that person's browser, so put it in `links.js` for the whole team.

## Use

- Type to search, or press `/` to jump to the search box. `Esc` clears it.
- **Copy link** copies the full URL.

## Calculator link

The calculator links point to `../acefluent-calculator/index.html`. This works when both folders sit side by side (as in `D:\Development`). When the calculator is hosted, replace those two URLs in `links.js` with its hosted address.

## Files

| Path | What it is |
|---|---|
| `index.html` | Page layout |
| `css/style.css` | Styles (same look as the calculator) |
| `js/links.js` | Every link. Edit this file. |
| `js/app.js` | Search, cards, copy, local links |

## Deploy

Any static host. The page lists internal tools (AWS, billing, finance sheets), so keep it behind a password or a private link. It has `noindex`.
