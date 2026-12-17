# Srijon Inventory System — Web

The website for managing products, categories and stock. It shows a dashboard with stock value, low-stock items and recent movements.

It talks to a small local API (`server.mjs` in the project root), so you'll run two things: the API and the website. The mobile app uses the same API, so changes show up in both.

## Before you start

You need [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) (version 22.15.1 was used). Check them:

```sh
git --version
node --version
npm --version
```

That's all. No database, API key or `.env` file.

## 1. Get the code

```sh
git clone https://github.com/csrijon/Product-Inventory-Management-Application.git
cd Product-Inventory-Management-Application
```

No Git? Use **Code → Download ZIP** on GitHub, unzip it, and open a terminal in that folder.

Keep the whole folder together. The website reads its colors from `shared/colors.json`, which lives outside `react-web`.

## 2. Install

```sh
cd react-web
npm install
```

## 3. Start the API

Open a terminal in the **project root** (the folder with `server.mjs`) and run:

```sh
node server.mjs
```

It doesn't print anything, and that's normal. Leave it running. To check it works, open <http://127.0.0.1:4100/api/products> — you should see a list or `[]`.

## 4. Start the website

In a second terminal:

```sh
cd react-web
npm run dev
```

Open the address it prints, usually <http://localhost:5173>, and click **Open demo**. The login is just for show, no real account is needed.

## Try it out

1. **Categories** → add one, e.g. *Stationery*.
2. **Products → Add product** → name *Pen*, SKU *PEN-01*, pick the category, price *25*, quantity *8*.
3. **Inventory** → pick the pen and reduce stock by *3*.
4. The balance should now be 5, and the change appears in the history.

Refresh the page — your data is still there, because the API saves it in `stock.json`.

Stop either server with **Ctrl+C**.

## Other commands

| Command | What it does |
| --- | --- |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the build (API must be running) |
| `npm run lint` | Check the code |

## If something goes wrong

| Problem | Try this |
| --- | --- |
| `Cannot find server.mjs` | You're inside `react-web`. Run `cd ..` first. |
| `EADDRINUSE` on port 4100 | The API is already running. Just use it. |
| "Failed to fetch" / inventory unavailable | Start the API, check the products link above, then press Refresh. |
| `Missing script: dev` | Run it from inside `react-web`. |
| Can't find `shared/colors.json` | You only have part of the repo. Clone or unzip the whole thing. |
| Install errors | Check `node --version`, then run `npm install` again. |

For the full API reference, see the [main README](../README.md#api).

---

© 2026 Srijon Chowdhury. All rights reserved.
