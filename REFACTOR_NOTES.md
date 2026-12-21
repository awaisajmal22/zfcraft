# Z&F Crafts — Modular React structure

- `client/src/App.jsx`: routing and shared layout
- `client/src/pages/`: each storefront and admin page
- `client/src/components/`: header, footer, product card and grid
- `client/src/context/StoreContext.jsx`: user and cart state
- `client/src/services/api.js`: authenticated HTTP calls
- `client/src/utils/imageUrl.js`: Google Drive thumbnail link conversion
- `client/src/utils/format.js`: price formatting
- `client/src/data/categories.js`: category definitions

## Run

From project root: `npm run install:all`, then `npm run dev`.
Copy `server/.env.example` to `server/.env`, configure MongoDB and JWT_SECRET, and set `PORT=5001` to avoid macOS port 5000 conflicts.

Google Drive images must be shared as Anyone with the link / Viewer. Google Drive may still block embedding; use a dedicated image host for production.

JazzCash and Easypaisa are not live integrations; the existing checkout keeps them disabled pending merchant credentials and server-side payment verification.
