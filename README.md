<div align="center">

# 🧺 RinseRush

**Laundry, handled.** A doorstep laundry and garment-care platform that connects customers, laundry partners and administrators in one place.

**🔗 [Live demo](https://claude.ai/artifact/2bSGX7fCQktmMXUouYhKpc)](https://claude.ai/artifact/PNjSyH3SGuEityNUovq5x7)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build-none-137c72)
![Status](https://img.shields.io/badge/status-academic%20project-f0ad54)

</div>

---

## 📌 Table of contents

1. [Problem statement](#-problem-statement)
2. [Objectives](#-objectives)
3. [Key features](#-key-features)
4. [How it works](#-how-it-works)
5. [Tech stack](#-tech-stack)
6. [System architecture](#-system-architecture)
7. [Database design](#-database-design)
8. [Billing and profit logic](#-billing-and-profit-logic)
9. [Project structure](#-project-structure)
10. [Getting started](#-getting-started)
11. [Demo accounts](#-demo-accounts)
12. [Deployment](#-deployment)
13. [Limitations](#-limitations)
14. [Future scope](#-future-scope)
15. [Author](#-author)

---

## ❓ Problem statement

Traditional laundry services are often expensive and inconvenient, and many don't offer doorstep delivery. RinseRush aims to provide **affordable, convenient and reliable laundry and garment-care services** through a single platform with **transparent pricing, doorstep service and real-time order tracking**.

## 🎯 Objectives

1. Develop a platform for laundry management.
2. Implement automated billing and service cost calculation.
3. Develop a module for user authentication.
4. Implement a time-slot booking module.

---

## ✨ Key features

RinseRush has **three role-based homes**. After sign-in, each user lands on their own dashboard, and the routes are protected so a customer can't open the admin or partner pages.

### 👤 Customer

| Feature | Description |
|---|---|
| Create account / Sign in | Register with name, phone, email and password |
| Make order | Choose service, cloth type, quantity, address and care notes |
| Select delivery slot | Pick separate pickup and delivery dates and 2-hour time slots, with validation |
| Make payment | Simulated checkout with UPI, card or cash on delivery |
| Track order | Live 5-stage timeline: Placed → Picked Up → Washing → Out for Delivery → Delivered |
| Cancel / Reschedule | Allowed until the order is picked up; paid orders are marked refunded on cancellation |
| Reviews & complaints | 1–5 star review after delivery; report an issue on any order and see the admin's reply |
| Update profile | Edit name, phone, default address and password |
| Notifications | Bell icon with unread count for admin broadcasts |

### 🏪 Laundry partner

| Feature | Description |
|---|---|
| New request queue | Unassigned orders appear instantly, with the payout for each |
| Accept orders | First partner to accept gets the job |
| Update status | Move an order forward one stage at a time; cash-on-delivery orders are marked paid on delivery |
| Earnings & rating | Total payouts (70% of service value), jobs in progress, completed orders, average rating |
| Availability toggle | Go offline to stop receiving new requests |
| Hub profile | Edit hub name, service area, owner details and password |

### 🛠️ Administrator

All admin tools sit in a single **dropdown menu**:

| Menu item | What it does |
|---|---|
| Overview | KPIs: revenue today and this month, total orders, orders waiting for a partner, active partners, customers, open complaints |
| All orders | Searchable, filterable table. **Click any order** for full details: customer, laundry, schedule, bill, payment, activity log. Assign or reassign a partner and change the status from there |
| Revenue | Gross revenue **daily (14 days), monthly (12 months) and yearly**, with a bar chart and breakdown table |
| Profits | Income, partner payouts, delivery cost, net profit and margin per period, with adjustable partner share and delivery cost |
| Active laundry partners | Live list with workload, deliveries, earnings and rating; add, edit, activate or deactivate partners |
| Customers | Manage customer information, view order history and spend, deactivate accounts |
| Reviews & complaints | Resolve open complaints with a reply; see all reviews and the average rating |
| Push notifications | Broadcast to everyone, customers only, or partners only |

Admin accounts can be created from the sign-up screen with an **admin access code**.

---

## 🔄 How it works

```mermaid
flowchart LR
    C[Customer books order] -->|saved to database| Q[Partner request queue]
    C -->|appears instantly| A[Admin order table]
    Q -->|partner accepts| P[Picked Up]
    P --> W[Washing]
    W --> O[Out for Delivery]
    O --> D[Delivered]
    D -->|customer| R[Review / Complaint]
    R --> A
```

1. The **customer** fills in the booking form, sees the bill update live, and confirms payment.
2. The order is written to the **database** with the status `Placed` and no partner.
3. Every **available partner** sees it in their queue. One accepts it, and it becomes their job.
4. The partner moves it through each stage. The **customer's tracker** and the **admin dashboard** update live.
5. After delivery, the customer can review or report an issue, and the admin resolves complaints.

---

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3 (custom design system with light and dark themes), vanilla JavaScript |
| Backend | JavaScript service layer (`api.js`): authentication, validation, billing, order workflow, analytics |
| Database | Document database with realtime sync when hosted on claude.ai; **localStorage** fallback everywhere else |
| Fonts | Manrope and DM Sans (Google Fonts) |
| Hosting | Any static host (GitHub Pages, Netlify, Vercel) |

No frameworks, no build tools and no `npm install`: open it and it runs.

---

## 🏗️ System architecture

```mermaid
flowchart TB
    subgraph Frontend["Frontend - app.js"]
        UI[Customer / Partner / Admin views]
        Router[Hash router + role guard]
    end
    subgraph Backend["Backend services - api.js"]
        Auth[Auth service]
        Orders[Order service]
        Billing[Billing engine]
        Admin[Admin and analytics]
        Notify[Notification service]
    end
    subgraph Data["Database layer - db.js"]
        Cloud[(Shared realtime DB)]
        Local[(localStorage fallback)]
    end
    UI --> Router --> Auth & Orders & Admin & Notify
    Orders --> Billing
    Auth & Orders & Admin & Notify --> Data
```

The **UI never touches data directly**. Every action goes through a backend service, which validates it and then reads or writes through the database layer. To move to a hosted backend such as Supabase or Firebase, only `db.js` needs to change.

---

## 🗄️ Database design

Three collections:

**`users`**
| Field | Type | Notes |
|---|---|---|
| `id` | string | `c_…` customer, `p_…` partner, `u_…` admin |
| `role` | string | `customer` / `partner` / `admin` |
| `name`, `email`, `password`, `phone`, `address` | string | email is unique |
| `hub`, `area` | string | partners only |
| `active` | boolean | partner availability / customer account status |
| `createdAt` | ISO date | |

**`orders`**
| Field | Type | Notes |
|---|---|---|
| `id`, `code` | string | code looks like `RR261204-ABC` |
| `customerId`, `customerName`, `customerPhone`, `address` | string | |
| `service`, `clothType`, `qty`, `notes` | string / number | |
| `pickupDate`, `pickupSlot`, `deliveryDate`, `deliverySlot` | string | |
| `base`, `gst`, `fee`, `total` | number | computed by the billing engine |
| `paymentMode`, `paymentStatus` | string | `Paid` / `Pending` / `Refunded` / `Not charged` |
| `status` | string | one of the 5 stages or `Cancelled` |
| `partnerId`, `partnerName` | string / null | null until accepted or assigned |
| `history` | array | `{ status, at, by }` audit trail |
| `review`, `complaint` | object / null | |

**`notifications`**: `id`, `title`, `message`, `audience` (`all` / `customers` / `partners`), `createdAt`, `by`.

---

## 💰 Billing and profit logic

| Service | Rate |
|---|---|
| Wash & Fold | ₹40 / kg |
| Wash & Iron | ₹60 / kg |
| Dry Cleaning | ₹150 / piece |
| Express Service | ₹100 / kg |

```
Service subtotal = rate × quantity
GST              = 18% of service subtotal
Pickup fee       = ₹40 flat
Total            = subtotal + GST + pickup fee
```

```
Income       = service subtotal + pickup fee   (GST goes to the government)
Partner pay  = 70% of service subtotal
Delivery     = ₹25 per order
Net profit   = income − partner pay − delivery cost
```

**Booking rules:** pickup can't be in the past or in a slot that has already ended; delivery must be on or after pickup, and in a later slot if it's the same day; quantity must be 1–50.

---

## 📁 Project structure

```
rinserush/
├── index.html        # Markup for login, customer, partner and admin homes
├── css/
│   └── style.css     # Design system, components, light/dark themes, responsive rules
├── js/
│   ├── db.js         # Database layer: realtime DB or localStorage, with change subscriptions
│   ├── api.js        # Backend services: Auth, Orders, Admin, Notify, billing
│   ├── app.js        # Frontend: routing, role guards, rendering, modals, live updates
│   └── seed.js       # Dummy users, partners, orders and notifications
└── README.md
```

---

## 🚀 Getting started

**Option 1: try it live**
Open the [live demo](https://claude.ai/artifact/2bSGX7fCQktmMXUouYhKpc) in your browser. Use the [demo accounts](#-demo-accounts) below to sign in.

**Option 2: just open it**
Download the repo and open `index.html` in a browser.

**Option 3: local server (recommended)**
```bash
git clone https://github.com/Harshit-Gill/rinserush.git
cd rinserush
python -m http.server 8000
# open http://localhost:8000
```

Outside claude.ai the app loads the dummy data into **localStorage**, so each browser keeps its own copy. Use **Reset demo data** in the footer to start fresh.

---

## 🔑 Demo accounts

| Role | Email | Password |
|---|---|---|
| Customer | `priya@demo.in` | `demo123` |
| Laundry partner | `freshfold@demo.in` | `demo123` |
| Administrator | `admin@rinserush.in` | `admin123` |

More dummy customers: `rohan@demo.in`, `ananya@demo.in`, `kabir@demo.in` (all `demo123`).
More partners: `spark@demo.in` (active), `urbanwash@demo.in` (inactive).

**Admin sign-up access code:** `RR-ADMIN-2026`

> **Try the full flow:** sign in as Priya and book an order → sign out, sign in as FreshFold and accept it, then move it forward → sign in as Admin to see it in the dashboard, revenue and profits.

---

## 🌐 Deployment

**GitHub Pages**
1. Push the code to a public repository.
2. Go to **Settings → Pages → Deploy from a branch → `main` / root → Save**.
3. The site goes live at `https://<username>.github.io/rinserush` (or under your custom domain).

It works the same on Netlify or Vercel: drag and drop the folder, with no build command.

---

## ⚠️ Limitations

- Payments are **simulated**; no real money is processed.
- Passwords are stored in **plain text**, and the admin access code lives in client-side code. This is fine for a demo but not for production.
- On static hosting, data lives in each browser's **localStorage**, so it doesn't sync between devices.
- Partner assignment is first-come, first-served; there is no location matching.

## 🔮 Future scope

- Hosted backend (Supabase / Firebase) with hashed passwords and row-level security
- Real payment gateway (Razorpay / Stripe) and invoice PDFs
- Email / SMS / push alerts on each status change
- Location-based partner assignment and route optimisation
- Coupons, subscriptions and loyalty points
- Mobile app (React Native / Flutter)
- ML-based demand forecasting for partner capacity planning

---

## 👨‍💻 Author

**Saptashwa Ray**, B.Tech CSE (AIML), Siddaganga Institute of Technology, Tumkur
GitHub: [@sappyray63](https://github.com/sappyray663)

<div align="center">

*A little less laundry. A lot more life.* ✳

</div>
