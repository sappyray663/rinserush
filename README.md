# RinseRush — Laundry, handled.

A doorstep laundry management platform with three separate homes: **Customer**, **Laundry Partner** and **Admin**.

## Features

**Customer:** create account, book an order, choose pickup & delivery slots, automated bill (rate × qty + 18% GST + ₹40 pickup), simulated payment (UPI / Card / COD), live order tracking, cancel / reschedule, reviews & complaints, update profile, notifications.

**Laundry Partner:** accept new requests, move orders through Placed → Picked Up → Washing → Out for Delivery → Delivered, earnings & ratings, availability toggle, hub profile.

**Admin:** overview dashboard, all orders with full details (assign partner, change status), revenue (daily / monthly / yearly), profits, active laundry partners (add / edit / deactivate), customer management, reviews & complaints, push notifications.

## Project structure

```
index.html        UI for all three homes
css/style.css     Styles (light + dark theme)
js/db.js          Database layer (shared cloud DB on claude.ai, localStorage elsewhere)
js/api.js         Backend services: auth, orders, billing, partners, analytics
js/app.js         Frontend: routing, rendering, user actions
js/seed.js        Dummy data
```

## Run it

Open `index.html` through any static server (for example `python -m http.server`) or GitHub Pages.
Outside claude.ai the app stores data in the browser's localStorage, so each browser has its own copy.

## Demo accounts

| Role     | Email               | Password |
|----------|---------------------|----------|
| Customer | priya@demo.in       | demo123  |
| Partner  | freshfold@demo.in   | demo123  |
| Admin    | admin@rinserush.in  | admin123 |

Admin sign-up needs the access code `RR-ADMIN-2026`.

> Demo project: payments are simulated and passwords are stored in plain text. Do not use real passwords.
