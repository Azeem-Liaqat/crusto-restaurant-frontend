# API Integration Plan for Crusto

Use this frontend with a backend by replacing local data and localStorage actions with API calls.

## Suggested API Endpoints

### Authentication
- POST `/api/auth/register/`
- POST `/api/auth/login/`
- GET `/api/auth/profile/`
- PUT `/api/auth/profile/`

### Menu
- GET `/api/categories/`
- GET `/api/foods/`
- GET `/api/foods/:id/`

### Cart
- GET `/api/cart/`
- POST `/api/cart/add/`
- PATCH `/api/cart/items/:id/`
- DELETE `/api/cart/items/:id/`
- POST `/api/cart/apply-coupon/`

### Orders
- POST `/api/orders/`
- GET `/api/orders/my/`
- GET `/api/admin/orders/`
- PATCH `/api/admin/orders/:id/status/`

### Reservations
- POST `/api/reservations/`
- GET `/api/reservations/my/`
- GET `/api/admin/reservations/`
- PATCH `/api/admin/reservations/:id/status/`

### Reviews
- POST `/api/reviews/`
- GET `/api/reviews/approved/`
- PATCH `/api/admin/reviews/:id/approval/`

### Coupons
- GET `/api/admin/coupons/`
- POST `/api/admin/coupons/`
- POST `/api/coupons/validate/`

### Contact
- POST `/api/contact/`
- GET `/api/admin/contact-messages/`

## Important Files

- `assets/js/data.js` has sample categories, foods, coupons, orders and reservations.
- `assets/js/main.js` has current frontend logic.

Replace `CRUSTO.foods`, `CRUSTO.categories`, etc. with fetch/axios calls when backend is ready.
