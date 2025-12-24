
---

# 📁 **API Directory Documentation (Next.js App Router – Backend)**

This folder contains **all backend Route Handlers** implemented using **Next.js App Router (`route.ts`)**.

APIs are organized by:

* **Role** (auth, user, partner, admin)
* **Domain** (booking, menu, city, services, payment)

This structure is **scalable, role-safe, and production-ready**.

---

## 📂 **FINAL API FOLDER STRUCTURE**

```txt
src/app/api/
├── auth/
│   ├── register/route.ts
│   ├── login/route.ts
│   ├── logout/route.ts
│   ├── send-verification-otp/route.ts
│   ├── verify-email/route.ts
│   └── otp-login/route.ts
│
├── users/
│   ├── profile/
│   │   ├── get/route.ts
│   │   ├── update/route.ts
│   │   └── kyc/
│   │       ├── upload/route.ts
│   │       └── status/route.ts
│   │
│   ├── apply-for-partner/
│   │   ├── status/route.ts
│   │   ├── registration/route.ts
│   │   ├── details/[id]/route.ts
│   │   ├── address-skills/[id]/route.ts
│   │   ├── preview/route.ts
│   │   ├── success/route.ts
│   │   └── update-request/[id]/route.ts
│   │
│   └── booking/
│       ├── create/route.ts
│       ├── my
            /list/route.ts
            /[id]/route.ts
│       ├── rating/route.ts
│       └── otp/get/[bookingId]/route.ts
│
├── partner/
│   ├── dashboard/
│   │   ├── earnings/route.ts
│   │   └── monthly-jobs/route.ts
│   │
│   ├── notifications/
│   │   ├── list/route.ts
│   │   └── read/[id]/route.ts
│   │
│   ├── bookings/
│   │   ├── assigned/route.ts
│   │   ├── details/[id]/route.ts
│   │   ├── update-status/[id]/route.ts
│   │   ├── otp/verify/[id]/route.ts
│   │   └── complete/[id]/route.ts
│   │
│   ├── profile/
│   │   ├── update-request/route.ts
│   │   └── documents/route.ts
│   │
│   └── menu/
│       ├── items/route.ts
│       └── add/route.ts
│
├── admin/
│   ├── dashboard/
│   │   ├── stats/route.ts
│   │   ├── city/
│   │   │   ├── add/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   ├── get/[id]/route.ts
│   │   │   └── list/route.ts
│   │
│   │   ├── partner/
│   │   │   ├── pending/route.ts
│   │   │   ├── approved/route.ts
│   │   │   ├── [profileId]/route.ts
│   │   │   ├── [profileId]/approve/route.ts
│   │   │   └── [profileId]/reject/route.ts
│   │
│   │   ├── menu/
│   │   │   ├── category/
│   │   │   │   ├── add/route.ts
│   │   │   │   ├── update/[id]/route.ts
│   │   │   │   └── list/route.ts
│   │   │   ├── cuisine/
│   │   │   │   ├── add/route.ts
│   │   │   │   ├── update/[id]/route.ts
│   │   │   │   └── list/route.ts
│   │   │   ├── item/
│   │   │   │   ├── add/route.ts
│   │   │   │   ├── update/[id]/route.ts
│   │   │   │   └── list/route.ts
│   │   │   └── event/
│   │   │       ├── add/route.ts
│   │   │       ├── update/[id]/route.ts
│   │   │       └── list/route.ts
│   │
│   │   ├── booking/
│   │   │   ├── list/route.ts
│   │   │   ├── assign-partner/[id]/route.ts
│   │   │   ├── approve-update-request/[id]/route.ts
│   │   │   └── otp/view/[bookingId]/route.ts
│   │
│   │   ├── offers/
│   │   │   ├── create/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   └── list/route.ts
│   │   ├── hero-slide/
│   │   │   ├── add/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   ├── delete/[id]/route.ts
│   │   │   └── list/route.ts
│   │   └── coupons/
│   │       ├── create/route.ts
│   │       ├── update/[id]/route.ts
│   │       └── list/route.ts
│
├── services/
│   ├── overview/route.ts
│   ├── menus/
│   │   ├── list/route.ts
│   │   └── [id]/route.ts
│   ├── partners/
│   │   ├── list/route.ts
│   │   └── [id]/route.ts
│   ├── events/
│   │   ├── list/route.ts
│   │   └── [id]/route.ts
│   └── city/
│       └── list/route.ts
│   └── hero-slide/
│       └── list/route.ts
│
├── payment/
│   ├── create-order/route.ts
│   └── verify/route.ts
│
└── utils/
    ├── prisma.ts
    ├── auth.ts
    ├── response.ts
    ├── uploader.ts
    ├── permissions.ts
    └── helpers/
        ├── otp.ts
        ├── coupon.ts
        ├── offer.ts
        ├── booking.ts
        └── partner.ts
```

---

## 🔧 **KEY CORRECTIONS MADE**

### ❌ Removed incorrect references

* ❌ `admin/auth/login` → **Admins use `/auth/login`**
* ❌ `getprofile` route → Correct is `users/profile/get`

### ✅ Added missing public routes

* `services/overview` → Homepage services preview
* `services/events/*` → Public event browsing

### 🔁 Naming consistency fixed

* `services/partner` → `services/partners`
* `[id]` vs `[profileId]` used intentionally

---

## 🌍 **PUBLIC SERVICES API FLOW**

| Route                     | Purpose                                   |
| ------------------------- | ----------------------------------------- |
| `/services/overview`      | Homepage preview (staff + menus + events) |
| `/services/partners/list` | Staff listing                             |
| `/services/partners/[id]` | Partner public profile                    |
| `/services/menus/list`    | Menu list + filters                       |
| `/services/menus/[id]`    | Menu detail                               |
| `/services/events/list`   | Event list                                |
| `/services/events/[id]`   | Event detail                              |
| `/services/city/list`     | Cities for filters                        |

---
