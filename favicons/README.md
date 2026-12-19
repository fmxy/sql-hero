# SQL Hero favicons

SQL Hero ships with **Sword Hero** embedded in [index.html](../index.html). The 16 px previews show how each design reads in a browser tab.

| Design | Tab | Preview | PNG downloads |
| --- | --- | --- | --- |
| 1 · Classic Hero | ![Classic](1-16.png) | ![Classic Hero on blue](1-128.png) | [16 px](1-16.png) · [48 px](1-48.png) · [128 px](1-128.png) · [Original](1.png) |
| 2 · Sword Hero | ![Sword](2-16.png) | ![Sword Hero on yellow](2-128.png) | [16 px](2-16.png) · [48 px](2-48.png) · [128 px](2-128.png) · [Original](2.png) |
| 3 · Headband Hero | ![Headband](3-16.png) | ![Headband Hero on a transparent background](3-128.png) | [16 px](3-16.png) · [48 px](3-48.png) · [128 px](3-128.png) · [Original](3.png) |

The full-size PNGs are 1254 × 1254 pixels. [Generation prompts](prompts.txt) document the three variations.

## Switch the tab icon

From the repository root, run the following command with Node.js. Replace `1` with the design number you want. It updates only the embedded 48 px PNG.

```sh
node - 1 <<'NODE'
const fs = require('node:fs')
const choice = process.argv[2]
if (!['1', '2', '3'].includes(choice)) throw Error('Choose 1, 2 or 3')
const png = fs.readFileSync('favicons/' + choice + '-48.png', 'base64')
const html = fs.readFileSync('index.html', 'utf8')
const icon = /(<link rel="icon"[^>]*href="data:image\/png;base64,)[^"]+/g
if (html.match(icon)?.length !== 1) throw Error('Expected one embedded PNG favicon')
fs.writeFileSync('index.html', html.replace(icon, (_, prefix) => prefix + png))
NODE
```

Open `index.html` in a fresh tab, review the one-line change in GitHub Desktop, then commit and push. The Cloudflare build copies only `index.html` into `dist/`, so the gallery stays in GitHub and visitors receive only the selected icon.
