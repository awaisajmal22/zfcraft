# Z&F Crafts — MERN handicrafts store

Responsive React/Vite storefront and Express/MongoDB backend for Pakistani handicrafts.

## Features
- Homepage, categories, search, product details, cart, checkout
- Customer registration/login, account order history
- Admin product CRUD, order statuses, custom-design inquiries
- COD and bank-transfer order creation; shipping Rs. 250, free at Rs. 5,000
- JazzCash and Easypaisa shown as **disabled until merchant onboarding**

## Setup
Requires Node.js 20+ and MongoDB.

```bash
npm install
npm run install:all
cp server/.env.example server/.env
cp client/.env.example client/.env
# edit server/.env with your MongoDB connection, JWT secret, and admin credentials
npm run seed --prefix server
npm run dev
```

Open http://localhost:5173. API runs at http://localhost:5000.

## Payment integration — important
**JazzCash and Easypaisa are NOT live.** The checkout intentionally disables these methods until approved merchant credentials and the provider-specific integration are implemented. `server/src/services/payments.js` is a fail-closed integration boundary, not a working payment adapter. Obtain the official current merchant integration guide and sandbox credentials for your merchant product; implement server-side signing and request initiation, verified callback/webhook processing, idempotency, reconciliation, and refund handling. Only then enable the gateways. Never trust browser redirects as payment confirmation.

Bank transfer currently stores an unpaid order; configure your actual bank account details and verification workflow before accepting transfers. COD orders remain pending for admin review.

## Production checklist
- Replace demo photos and sample products with licensed, accurate product images.
- Configure HTTPS, strong secrets, strict CORS, secure hosting, backups, email notifications, logging, monitoring, taxes and shipping policies.
- Add atomic stock reservations/decrements, admin payment audit trail, refund handling, checkout idempotency, abuse protection, and integration tests before accepting real orders at scale.
- Implement image upload/storage, order confirmation emails, customer address validation, password reset, and privacy/returns pages.
- Never use demo credentials or commit `.env` files.

## Structure
- `client/`: React storefront/admin
- `server/`: Express API, Mongoose models, authentication, orders and payment adapter boundary


## Z&F Crafts Liquid Glass edition
- New categories: Beaded Jewelry, Resin Jewelry, Resin Coaster, Resin Keychain, Mobile Charms, Customize Mug, Customize LED Lamps, Customized Diaries, Customized Pens, Customize Wallet Set.
- WhatsApp: +92 317 6516842 (03176516842), via `client/src/data/contact.js`.
- Liquid-glass CSS: `client/src/style.css` (blur, translucent surfaces, highlights, shadows, responsive layout).
- Seed products with `npm run seed --prefix server`. Seed uses **illustrative prices** and zero stock until owner confirms availability. Existing records are not overwritten.
- Add real product photos and prices in the admin dashboard. Google Drive image URLs are converted to thumbnail URLs but external hosting may still restrict embedding.
- JazzCash/Easypaisa remain disabled pending approved merchant credentials and tested server-side gateway flows; do not accept live payments until integrated.
- Default API port 5001 (set `PORT=5001` in `server/.env`); client Vite proxy targets 5001.


## Business contacts and architecture
- Email: zfcrafts9@gmail.com
- Facebook: https://www.facebook.com/share/1DwrxmKfLF/
- WhatsApp: +92 317 6516842
- Contact page: `/contact`
- See `MVVM_ARCHITECTURE.md` for frontend structure and current MVVM coverage.
