# Srijon Inventory System

A small inventory manager with a React website and a React Native app. Both talk to the same local API, so a product added on the web shows up on the phone after a refresh.

You can add categories and products, adjust stock, and see low-stock items and recent movements on a dashboard.

```text
react-web/      website (Vite + React + Material UI)
react-native/   Android / iOS app
shared/         color palette used by both
server.mjs      mock REST API (no dependencies)
stock.json      saved data
```

> Each app also has its own, more detailed guide. If you get stuck, check [react-web/README.md](react-web/README.md) (website) or [react-native/README.md](react-native/README.md) (mobile app).

## What you need

- Node.js 22.15.1 and npm
- For the app: JDK 17 and Android Studio (or Xcode on a Mac). In Android Studio's SDK Manager install SDK Platform 37, Build Tools 37.0.0, Platform Tools and NDK 28.2.13676358, and set `ANDROID_HOME` to the SDK folder.
- An Android emulator, or a phone with USB debugging on (`adb devices` should list it)

No database, API key or `.env` file is needed.

## Install

```sh
git clone https://github.com/csrijon/Product-Inventory-Management-Application.git
cd Product-Inventory-Management-Application
(cd react-web && npm install)
(cd react-native && npm install)
```

## Run

Start the API first and leave it running.

```sh
node server.mjs
```

It prints nothing. Open http://127.0.0.1:4100/api/products to check — you should see a list or `[]`.

**Website** (second terminal), then open http://localhost:5173:

```sh
cd react-web
npm run dev
```

**Android app** (two more terminals, emulator or USB device connected):

```sh
cd react-native
npm start
```

```sh
cd react-native
adb reverse tcp:4100 tcp:4100
adb reverse tcp:8081 tcp:8081
npm run android
```

Re-run the two `adb reverse` lines whenever you reconnect the device.

**iOS simulator** (Mac only): after the API and Metro are running, `cd react-native && bundle install && (cd ios && bundle exec pod install) && npm run ios`.

On the sign-in screen tap **Open demo**. Login is only a UI demo.

## Screenshots

### Website

<p>
  <img src="docs/screenshots/web-login.jpg" width="330" alt="Sign in">
  <img src="docs/screenshots/web-dashboard.jpg" width="330" alt="Dashboard">
  <img src="docs/screenshots/web-products.jpg" width="330" alt="Products">
</p>

<p>
  <img src="docs/screenshots/web-add-product.jpg" width="330" alt="Add product">
  <img src="docs/screenshots/web-categories.jpg" width="330" alt="Categories">
  <img src="docs/screenshots/web-inventory.jpg" width="330" alt="Inventory">
</p>

### Mobile app

<p>
  <img src="docs/screenshots/login.jpg" width="150" alt="Sign in">
  <img src="docs/screenshots/dashboard.jpg" width="150" alt="Dashboard">
  <img src="docs/screenshots/products.jpg" width="150" alt="Products">
  <img src="docs/screenshots/product-details.jpg" width="150" alt="Product details">
</p>

<p>
  <img src="docs/screenshots/add-product.jpg" width="150" alt="Add product">
  <img src="docs/screenshots/categories.jpg" width="150" alt="Categories">
  <img src="docs/screenshots/inventory.jpg" width="150" alt="Inventory">
  <img src="docs/screenshots/movement-history.jpg" width="150" alt="Movement history">
</p>

## API

Base URL: `http://127.0.0.1:4100/api`. Bodies are JSON. Data is saved to `stock.json` next to `server.mjs`; delete that file to start fresh. There is no authentication, so keep it local.

| Method | Path | What it does |
| --- | --- | --- |
| GET, POST | `/products` | List / create products |
| GET, PUT, DELETE | `/products/{id}` | Read / update / delete one product |
| GET, POST | `/categories` | List / create categories |
| GET, PUT, DELETE | `/categories/{id}` | Read / update / delete one category |
| GET | `/inventory` | Products plus movement history |
| POST | `/inventory/adjust` | Add or remove stock |

Create a category:

```json
{ "name": "Stationery", "description": "Office supplies", "status": "ACTIVE" }
```

Create a product (use the category's `id`):

```json
{
  "name": "Pen", "sku": "PEN-01", "categoryId": "<category id>",
  "description": "Blue ink", "price": 25, "quantity": 8,
  "image": "", "status": "ACTIVE"
}
```

Remove 3 units of stock:

```json
{ "productId": "<product id>", "delta": -3 }
```

Rules worth knowing:

- Category names and SKUs must be unique (case-insensitive). A category that still has products can't be deleted.
- Price must be positive. Quantity is a whole number, never negative.
- Updating a product also needs `previousQuantity` (the last saved stock), so edits don't overwrite changes made elsewhere.
- 5 units or fewer counts as low stock.
- Bad requests return HTTP 400 with `{ "error": "..." }`.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Port 4100 already in use | The API is probably already running. Reuse it. |
| App says inventory unavailable | Check the API in a browser, then re-run `adb reverse tcp:4100 tcp:4100`. |
| Metro crashes with `Promise.withResolvers` | Wrong Node version. Use 22.15.1 (`nvm use` inside `react-native`). |
| Metro can't find `shared/colors.json` | Clone the whole repo, not one folder. Then `npm start -- --reset-cache`. |
| Android SDK not found | Set `ANDROID_HOME`, or `sdk.dir` in `react-native/android/local.properties`. |

Still stuck? The [website guide](react-web/README.md) and [mobile app guide](react-native/README.md) have more detail.

---

© 2026 Srijon Chowdhury. All rights reserved.
