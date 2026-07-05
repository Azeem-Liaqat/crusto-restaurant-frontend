# Crusto Frontend

This is a complete responsive frontend built from the uploaded Google Stitch UI/UX ZIP reference.

## Included Pages

- `index.html` — Home page
- `menu.html` — Dynamic menu with filters and cart
- `food-details.html` — Food details page
- `checkout.html` — Cart and checkout flow
- `reservation.html` — Table reservation flow
- `login.html` — Login/register UI
- `profile.html` — Customer profile, orders, reservations, reviews
- `contact.html` — Contact form and map-style location section
- `admin.html` — Admin dashboard with orders, reservations, foods, stats and chart UI

## Features

- Fully responsive desktop/tablet/mobile layout
- Animated hero, cards, cart drawer, success modals, admin counters and chart bars
- Dynamic food menu data from `assets/js/data.js`
- LocalStorage cart system
- Coupon demo: `WELCOME10` and `CRUSTO20`
- Checkout success modal
- Reservation success modal
- Login/register simulated frontend flow
- Admin dashboard frontend tables
- Floating WhatsApp button
- Reference screenshots and design system copied into `assets/reference/`

## How to Run

Open `index.html` directly in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Backend Integration Notes

Currently this is a frontend-only static build. To connect to Django REST Framework or any backend, replace the demo data in:

```text
assets/js/data.js
```

with API calls for foods, categories, orders, reservations, reviews, coupons and contact messages.

Suggested backend API base:

```text
/api/categories/
/api/foods/
/api/orders/
/api/reservations/
/api/reviews/
/api/coupons/
/api/contact/
/api/dashboard/
```

## Source Reference

The UI style is based on the provided Stitch ZIP design system and screenshots, not copied from any external restaurant website.

## Latest Premium Update

This version includes extra frontend polish:

- Azeem is used as the demo customer name instead of Awais.
- Quick View modal for food cards.
- Favorite food persistence with localStorage.
- Scroll progress bar.
- Back-to-top button.
- Ripple effects on buttons, chips and icons.
- Cart sparkle animation when adding an item.
- Confetti animation on order and reservation success.
- Animated order tracking timeline on checkout success.
- Improved hover effects, modal transitions and mobile-friendly interactions.
