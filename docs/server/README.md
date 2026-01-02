
---

# 📁 **API Directory Documentation (Next.js App Router – Backend)**

This folder contains **all backend Route Handlers** implemented using **Next.js App Router (`route.ts`)**.

APIs are organized by:

* **Role** → `auth`, `users`, `partner`, `admin`
* **Domain** → `booking`, `menu`, `city`, `services`, `payment`

This structure is **scalable, role-safe, and production-ready**.

---

## 📂 **API FOLDER STRUCTURE**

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
│   ├── notifications/
│   │   ├── list/route.ts
│   │   └── read/[id]/route.ts│   │
│   └── booking/
│       ├── create/route.ts
│       ├── my/
│       │   ├── list/route.ts
│       │   └── [id]/route.ts
│       ├── rating/route.ts
│       └── otp/
│           └── get/[bookingId]/route.ts
│
├── partner/
│   ├── dashboard/
│   │   ├── route.ts
│   │   ├── earnings/route.ts
│   │   └── monthly-jobs/route.ts
│   │
│   ├── notifications/
│   │   ├── list/route.ts
│   │   └── read/[id]/route.ts
│   │
│   ├── bookings/
│   │   ├── route.ts                     # GET all partner bookings
│   │   ├── assigned/route.ts            # GET assigned bookings
│   │   ├── details/[id]/route.ts        # GET booking details
│   │   ├── accept/[id]/route.ts         # PUT accept booking
│   │   ├── reach-otp/[id]/route.ts      # POST verify reach-location OTP
│   │   ├── complete-otp/[id]/route.ts   # POST verify completion OTP
│   │   └── complete/[id]/route.ts       # PUT mark booking completed
│   │
│   ├── profile/
│   │   ├── route.ts                     # GET partner profile
│   │   ├── update/route.ts              # PUT update profile
│   │   └── documents/route.ts           # POST/GET KYC documents
│   │
│   └── menu/
│       ├── route.ts                     # GET partner menus
│       └── add/route.ts                 # POST add menu
│
├── admin/
│   ├── dashboard/
│   │   └── stats/route.ts
│   ├── notifications/
│   │   ├── list/route.ts
│   │   └── read/[id]/route.ts│   │
│   ├── city/
│   │   ├── add/route.ts
│   │   ├── update/[id]/route.ts
│   │   ├── get/[id]/route.ts
│   │   └── list/route.ts
│   │
│   ├── partner/
│   │   ├── pending/route.ts
│   │   ├── approved/route.ts
│   │   ├── [profileId]/route.ts
│   │   ├── [profileId]/approve/route.ts
│   │   └── [profileId]/reject/route.ts
│   │
│   ├── menu/
│   │   ├── category/
│   │   │   ├── add/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   └── list/route.ts
│   │   ├── cuisine/
│   │   │   ├── add/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   └── list/route.ts
│   │   ├── item/
│   │   │   ├── add/route.ts
│   │   │   ├── update/[id]/route.ts
│   │   │   └── list/route.ts
│   │   └── event/
│   │       ├── add/route.ts
│   │       ├── update/[id]/route.ts
│   │       └── list/route.ts
│   │
│   ├── booking/
│   │   ├── list/route.ts
│   │   ├── assign-partner/[id]/route.ts
│   │   ├── approve-update-request/[id]/route.ts
│   │   └── otp/view/[bookingId]/route.ts
│   │
│   ├── offers/
│   │   ├── create/route.ts
│   │   ├── update/[id]/route.ts
│   │   └── list/route.ts
│   │
│   ├── hero-slide/
│   │   ├── add/route.ts
│   │   ├── update/[id]/route.ts
│   │   ├── delete/[id]/route.ts
│   │   └── list/route.ts
│   │
│   └── coupons/
│       ├── create/route.ts
│       ├── update/[id]/route.ts
│       └── list/route.ts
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
│   ├── city/
│   │   └── list/route.ts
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
        └── notificationHelper.ts
```

---

## 🔧 **KEY CORRECTIONS APPLIED**

### ✔ Fixed broken paths

* `users/booking/my/list` indentation corrected
* OTP routes grouped properly under `otp/`

### ✔ Added missing **Partner APIs**

* Dashboard, bookings lifecycle, notifications, profile, menu

### ✔ Enforced naming consistency

* `services/partners` (not `partner`)
* `[id]` vs `[profileId]` used intentionally
* One action = one route

### ✔ Removed invalid concepts

* ❌ `admin/auth/login`
* ❌ `getprofile`

---

## 🌍 **PUBLIC SERVICES API FLOW**

| Route                         | Purpose                |
| ----------------------------- | ---------------------- |
| `/api/services/overview`      | Homepage preview       |
| `/api/services/partners/list` | Staff listing          |
| `/api/services/partners/[id]` | Partner public profile |
| `/api/services/menus/list`    | Menu list              |
| `/api/services/menus/[id]`    | Menu details           |
| `/api/services/events/list`   | Event list             |
| `/api/services/events/[id]`   | Event details          |
| `/api/services/city/list`     | City filters           |

---
