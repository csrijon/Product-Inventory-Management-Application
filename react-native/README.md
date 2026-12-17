# Srijon Inventory System — Mobile app

The React Native app lets you manage products and categories, adjust stock and review movement history. It shares a local REST API with the [React website](../react-web/). You can run the mobile app without starting the website.

## 1. Clone the whole repository

On GitHub, choose **Code → HTTPS**. Replace the first argument below with the copied URL. The second argument sets the local folder name. Keep the quotes around the folder name because it contains an ampersand.

```sh
git clone "PASTE_GITHUB_HTTPS_URL_HERE" "Product-&-Inventory-Management-Application"
cd "Product-&-Inventory-Management-Application"
```

### Project structure

```text
Product-&-Inventory-Management-Application/
├── react-native/
├── react-web/
├── shared/
│   └── colors.json
├── server.mjs
└── stock.json
```

| Path from the project root | Purpose |
| --- | --- |
| [react-native/](./) | Mobile app. This README lives here. Run mobile npm commands here. |
| [react-web/](../react-web/) | Website with its own package.json and dependencies. |
| [shared/colors.json](../shared/colors.json) | Color palette imported by both clients. |
| [server.mjs](../server.mjs) | Mock REST API. Start it once from the project root. |
| `stock.json` | Saved inventory beside `server.mjs`. If omitted from GitHub, the server creates it on the first successful write. |

Clone the entire repository so both clients can import the shared palette. There is no root `package.json`. Each client has its own `package-lock.json`.

## 2. Install the mobile dependencies

Use **Node.js 22.15.1** with npm. Node 20 can cause Metro to crash with `Promise.withResolvers is not a function`. If you use nvm, run `nvm install` and `nvm use` inside `react-native` to select the version in [.nvmrc](.nvmrc).

From the repository root, run these commands once after cloning.

```sh
cd react-native
node --version
npm ci
cd ..
```

The root server uses Node's built-in modules. It needs no separate npm install, database, API key or environment file.

### Android prerequisites

- Install JDK 17 and Android Studio. Set `JAVA_HOME` and `ANDROID_HOME` to the local JDK and Android SDK directories.
- In SDK Manager, install Android SDK Platform 37, Build Tools 37.0.0, Platform Tools and NDK 28.2.13676358. Add the SDK's `platform-tools` directory to your PATH.
- Start an Android emulator or connect one Android device with USB debugging enabled. Accept the debugging prompt on the device. Run `adb devices` and confirm the device is listed as `device`.

## 3. Run on Android

Open three terminals in the **repository root**. Keep the first two running. If the terminal opens inside `react-native`, run `cd ..` once to reach the folder containing `server.mjs` before following these steps.

### Terminal 1 — Local API

```sh
node server.mjs
```

The server normally starts silently. Open [the products endpoint](http://127.0.0.1:4100/api/products) on the computer. A fresh database returns `[]`. If the website already uses this server, reuse it.

### Terminal 2 — Metro

```sh
cd react-native
npm start
```

Wait for Metro to report that it is ready on port 8081.

### Terminal 3 — Connect and launch

```sh
cd react-native
adb reverse tcp:4100 tcp:4100
adb reverse tcp:8081 tcp:8081
npm run android
```

The first build downloads Gradle dependencies and can take several minutes. Port 4100 connects the device to the inventory API. Port 8081 connects it to Metro. Repeat the reverse commands after reconnecting the device.

### Check the first run

1. Tap **Open demo**. The login screen demonstrates the UI only. It does not verify credentials or issue tokens.
2. In **Categories**, add a category named Stationery. In **Products**, add a Pen with SKU PEN-01, price 25 and quantity 8.
3. In **Inventory**, select the Pen and reduce stock by 3. The balance should be 5. Check the movement history and the low-stock count on the dashboard.
4. If the website is running, refresh it to see the same balance. Both clients read the same server data.

## 4. Run on the iOS simulator

Use a Mac with Xcode, an iOS simulator, Ruby and Bundler. Start the API and Metro as described above on the Mac. In a third terminal, start at the repository root.

```sh
cd react-native
bundle install
cd ios
bundle exec pod install
cd ..
npm run ios
```

The simulator can reach the Mac through the configured loopback address. A physical iPhone requires a reachable API host. The default server listens only on the computer's loopback interface.

## 5. Mock API and server.mjs

[server.mjs](../server.mjs) is the local HTTP server for both clients. It routes requests, generates IDs, validates records and records stock movements. It loads `stock.json` beside the server at startup. If the file is absent, the server starts empty and creates it on the first successful write. Changes persist across restarts. No seed file is required.

The server accepts cross-origin requests and has no authentication. Use sample data and keep it local. To start with empty inventory, stop the server, back up and rename `stock.json`, then restart the server.

**Base URL** — `http://127.0.0.1:4100/api`. The [mobile API client](src/services/api.js) uses Fetch. Send JSON request bodies with `Content-Type: application/json`. Replace `{id}` with a generated record ID.

| Method | Path relative to the base URL | Successful response |
| --- | --- | --- |
| GET | `/products` | Product array |
| GET | `/products/{id}` | One product |
| POST | `/products` | Created product |
| PUT | `/products/{id}` | Updated product |
| DELETE | `/products/{id}` | Deleted ID |
| GET | `/categories` | Category array |
| GET | `/categories/{id}` | One category |
| POST | `/categories` | Created category |
| PUT | `/categories/{id}` | Updated category |
| DELETE | `/categories/{id}` | Deleted ID |
| GET | `/inventory` | Object with `products` and `history` arrays |
| POST | `/inventory/adjust` | Product with its new balance |

### Example request bodies

Create a category with `POST /categories`. Use its returned `id` as the product's `categoryId`.

```json
{
  "name": "Stationery",
  "description": "Office supplies",
  "status": "ACTIVE"
}
```

Create a product with `POST /products`.

```json
{
  "name": "Pen",
  "sku": "PEN-01",
  "categoryId": "REPLACE_WITH_CATEGORY_ID",
  "description": "Blue ink",
  "price": 25,
  "quantity": 8,
  "image": "",
  "status": "ACTIVE"
}
```

Adjust stock with `POST /inventory/adjust`. Use the product's returned ID. Positive deltas add units and negative deltas remove units.

```json
{
  "productId": "REPLACE_WITH_PRODUCT_ID",
  "delta": -3
}
```

### Validation and errors

- Names are required. Category names and SKUs must be unique regardless of case. A category in use cannot be deleted.
- Products need an existing category, a nonempty SKU, a positive price and a nonnegative whole-number quantity. Images are optional HTTPS URLs. Status is `ACTIVE` or `INACTIVE`.
- For a product PUT, send the full product fields plus numeric `previousQuantity` equal to the latest saved balance. If stock changed elsewhere, reload the product before editing again.
- Adjustments require a nonzero integer and cannot make stock negative. A quantity of five or less counts as low stock. History records the product name, SKU, signed delta, resulting balance and date.
- Successful data requests return HTTP 200. Invalid requests return HTTP 400 with a JSON error such as `{"error":"SKU already exists"}`.

## 6. Project architecture

[App.jsx](App.jsx) sets up React Native Paper and the demo session. [Workspace](src/navigation/Workspace.jsx) manages the navigation stack, tab bar and shared loading and error states. [Screens](src/screens/) compose reusable [components](src/components/) for forms, charts and lists.

[useShop](src/hooks/useShop.js) loads products, categories and inventory through [api.js](src/services/api.js). It refreshes the data after successful writes. [Shop context](src/context/Shop.js) makes this state available to screens. [useCatalog](src/hooks/useCatalog.js) filters products locally. The website and app share [colors.json](../shared/colors.json) and API data. Each client manages its own UI state.

## 7. Checks and troubleshooting

Run these commands in `react-native`.

```sh
npm run lint
npm test -- --runInBand
npx tsc --noEmit
```

| Symptom | What to check |
| --- | --- |
| Port 4100 already in use | Check the products endpoint. Reuse the running inventory server if it responds correctly. |
| Inventory unavailable | Verify the API on the computer and run `adb reverse --list`. Reconnect port 4100 if needed. |
| Metro cannot find shared colors | Confirm `shared/colors.json` is beside the two client directories in the checkout. Restart Metro with `npm start -- --reset-cache`. |
| Android SDK not found | Check `ANDROID_HOME` or set `sdk.dir` in a local `android/local.properties` file. |
| Permission denied for gradlew | On macOS or Linux, run `chmod +x android/gradlew` from the mobile directory. |
