# 🔄 Tastico App Flow & Functionality Analysis

**Author:** Senior Functionality Tester  
**Project:** Tastico - Staff Service Platform  
**Date:** April 1, 2026

---

## 🗺️ High-Level User Journey
The application revolves around a core service booking engine. Below is the simplified flow from discovery to fulfillment.

```mermaid
graph TD
    A[Landing Page] -->|Click Service| B(Booking Details)
    A -->|Click Menu| C(Menu Explorer)
    C -->|Select Category| D(Menu Listing)
    D -->|Book| B
    B -->|Step 1: Info| E[Details Form]
    E -->|Step 2: Selection| F[Menu Customization]
    F -->|Step 3: Summary| G[Booking Review]
    G -->|Step 4: Payment| H[Razorpay Integration]
    H -->|Success| I[Confirmation & Notifications]
    I -->|Internal| J[Partner Assignment Loop]
```

---

## 1. 📂 Core Functionality Modules

### A. Booking Engine (Multi-Step Form)
- **Routes:** `/user/booking/create/*`
- **Flow Details:**
  1. **Details (`/details`)**: Guest count, Date, Time, and Address indexing via `MapPicker`.
  2. **Menu Selection (`/menu`)**: Redux-backed state for persisted cart items.
  3. **Review (`/review`)**: Price breakdown including GST and platform fees.
  4. **Payment (`/payment`)**: Handshake between Razorpay and `/api/payment/booking/verify`.

### B. Partner Onboarding & Dashboard
- **Routes:** `/partner/*`
- **Logic:** Partners must be verified before appearing in the "Elite Staff" section.
- **Functions:** Order management, available shifts, and profile updates.

### C. Admin Control Center
- **Routes:** `/admin/*`
- **Logic:** Super Admin oversight on all bookings, payments, and system configurations.

---

## 2. 🧪 Functionality Test Points

### ✅ Redux State Persistence
- **Scenario:** User selects "Chef" on landing page, enters details, but then clicks "Refresh".
- **Tester View:** Ensure `ReduxPersist` or state management persists the `serviceCategory` across route changes.
- **Finding:** Currently, state is managed in `booking.slice.ts`. Need to verify if page refreshes reset the selection.

### ✅ Address & Map Geocoding
- **Scenario:** User picks a location in a non-serviceable suburb.
- **Tester View:** Functionality must trigger a "Service Unavailable" toast if the latitude/longitude falls outside the operational radius of `cityId`.

### ✅ Multi-Service Logic
- **Scenario:** Booking "Bartender" + "Waiter" + "Singer".
- **Tester View:** Validate if the platform allows simultaneous multi-role bookings in a single transaction (refer to `B-003` in Bug Report).

---

## 3. 🚦 Integration Flow (API)

| Event | Endpoint | Expected Action |
| :--- | :--- | :--- |
| **Login** | `/api/auth/login` | Set `authToken` cookie |
| **Create Booking** | `/api/users/booking/create` | Return `bookingId` |
| **Verify Payment** | `/api/payment/booking/verify` | Update DB status to `PAID` |
| **Notification** | `/api/notifications/unread-count` | Polling for real-time dashboard updates |

---

## 🚩 Critical Flow Gaps (Functional Risks)
1. **Uninterrupted Redirection**: Clicking a service card redirects to the booking page immediately, preventing comparative shopping or multi-selection on the home page.
2. **Missing Empty States**: If `/services/menus` returns empty for a `categoryId`, ensure a "No Menus Found" view exists rather than a blank screen.
3. **Payment Timeout**: If a user closes the Razorpay modal, the system must ensure the booking record remains as `PENDING` rather than being deleted, allowing for later payment.

---
> [!NOTE]
> This flow analysis should be used to design automated E2E tests using tools like Playwright or Cypress.
