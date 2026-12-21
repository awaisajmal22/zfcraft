# Z&F Crafts — MVVM architecture

## Frontend
- `src/views/`: route-level React views (presentation).
- `src/components/`: reusable visual components; `components/admin/` has one file per admin feature.
- `src/viewmodels/`: React hooks for business logic and asynchronous state. Admin and custom request features use dedicated hooks.
- `src/context/StoreContext.jsx`: shared cart and session state (legacy store view-model, preserved for compatibility).
- `src/services/api.js`: HTTP client / model access.
- `src/config/business.js`: single source of truth for email, Facebook and WhatsApp.
- `src/data/`: categories and compatibility contact exports.
- `src/utils/`: image URL conversion and formatting.

Other legacy views still contain some local state; they have been isolated into their own files but are not yet strict MVVM throughout. The admin and custom request flows demonstrate the intended view/view-model separation. Backend retains its existing Express route/model/service architecture.

## Payments
JazzCash and Easypaisa are not activated. Do not accept online payments until merchant onboarding, signature verification and server-side confirmation are completed.
