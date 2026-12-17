# Srijon Inventory System — Web

The React website for the inventory system. Setup, API docs and troubleshooting are in the [main README](../README.md).

## Run

Start the API from the project root (`node server.mjs`), then:

```sh
npm install
npm run dev
```

Open http://localhost:5173 and click **Open demo**.

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the build (API must still be running) |
| `npm run lint` | ESLint |

## Layout

- `src/pages/` – screens, `src/components/` – shared UI, `src/css/` – styles
- `src/hooks/useShop.js` – loads data and refreshes after changes
- `src/services/api.js` – calls the API in `server.mjs`
- Colors come from `../shared/colors.json`, so keep the repo folders together.
