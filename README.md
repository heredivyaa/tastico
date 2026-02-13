





---

# 🍽️ Tastico — On-Demand Culinary & Home Services Platform

**Tastico** is a **full-stack service marketplace platform** that connects customers with professional chefs, bartenders, cleaners, and other domestic service providers for home events and everyday needs.

The platform supports **real-time bookings, role-based dashboards, secure payments, OTP verification, reviews, notifications, and admin operations**, all built with a **scalable and maintainable architecture**.

---

## 🚀 Features

### 👤 Customer

* Browse services, menus, and cities
* Add menus to cart and place bookings
* Secure online payments
* Real-time booking status tracking
* Ingredient ordering
* Rate and review service partners
* Notification system

### 🤝 Partner (Service Provider)

* Partner onboarding and admin approval
* View assigned bookings
* Accept or reject bookings
* OTP-based arrival and completion verification
* Booking timeline tracking
* Earnings and performance dashboard

### 🛠️ Admin

* User and partner management
* Partner approval workflow
* Assign partners to bookings
* Revenue and booking analytics
* Monitor platform activity
* Notification control

---

## 🧱 Tech Stack

### Frontend

* **Next.js 16.0.8 (App Router)**
* **React + TypeScript**
* **Tailwind CSS** (Design Tokens + Dark Mode)
* **TanStack Query (React Query)**
* Shadcn UI
* Swiper.js (carousels)
* Recharts (analytics & charts)
* Lucide Icons

### Backend

* **Node.js**
* **Express.js**
* **PostgreSQL**
* **Prisma ORM** (Enums & Type Safety)
* JWT Authentication
* Role-Based Access Control (RBAC)

### Payments & Services

* Razorpay (Payments & Refunds)
* OTP verification (Arrival & Completion)
* Notification system
* Image uploads (Cloud storage)

---

## 🗂️ Project Structure

```
tastico/
├── app/                      # Next.js App Router
│   ├── admin/
│   ├── partner/
│   ├── user/
│   └── auth/
│
├── components/
│   ├── shared/
│   ├── booking/
│   ├── cart/
│   ├── dashboard/
│
├── hooks/
│   ├── user/
│   ├── partner/
│   ├── admin/
│   └── notifications/
│
├── services/
│   ├── api.ts
│   ├── admin.service.ts
│   ├── partner.service.ts
│
├── lib/
│   ├── api.ts
│   ├── auth.ts
│
├── styles/
│   └── globals.css
│
└── README.md
```

---

## 🎨 Design System

* Fully token-based Tailwind setup
* OKLCH color space
* Light & Dark mode support
* Semantic color tokens (`primary`, `success`, `warning`, `error`)
* Reusable `Card`, `Button`, and `Badge` components

---

## 🔐 Authentication & Authorization

* JWT-based authentication
* Secure HTTP-only cookies
* Role-based route protection
* Separate dashboards for:

  * Customer
  * Partner
  * Admin

---

## 🔔 Notifications

* Real-time notification system
* Unread notification badge
* Mark all as read
* Role-aware routing

---

## 💳 Payments Flow

1. Customer places a booking
2. Payment initiated via Razorpay
3. Booking confirmed
4. Partner assigned
5. OTP verification:

   * Arrival OTP
   * Completion OTP
6. Review and rating submission
7. Refund handling (if booking is cancelled)

---

## 📦 Cart System

* Add and remove menu items
* Persistent cart state
* Optimistic UI updates
* Cart summary and checkout
* Clean React Query hooks architecture

---

## 📊 Dashboards

### Admin Dashboard

* Total users and partners
* Booking analytics
* Revenue charts
* Pending approvals and assignments

### Partner Dashboard

* Assigned bookings
* Booking timeline tracking
* Earnings overview
* OTP actions

### User Dashboard

* Booking history
* Payment status
* Reviews
* Notifications

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=
JWT_SECRET=your_secret
EMAIL_USER=
EMAIL_PASS=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
PARTNER_REGISTRATION_FEE=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=your_secret
```

---

## 🧪 Running Locally

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/tastico.git
cd tastico
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

Open in browser:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🧠 Best Practices Used

* Clean separation of concerns
* Custom React Query hooks
* Optimistic UI updates
* Centralized API layer
* Reusable UI components
* Theme-safe styling
* Scalable folder structure

---

## 📈 Future Enhancements

* Real-time chat between user and partner
* Push notifications
* Multi-city expansion
* Subscription plans
* AI-based partner recommendations

---

## 👨‍💻 Author

**Rohit Kumar**
Full Stack Developer
MERN | Next.js | System Design | Payments

---
