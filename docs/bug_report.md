# 🐛 Tastico Bug & Issues Report

**Author:** QA Lead / Senior Tester (20+ Years Exp)  
**Project:** Tastico - Taste At Service Platform  
**Date:** April 1, 2026

---

## 🔴 Critical Issues (P0)

### 1. Development Environment Crash (`Exit Code 1`)
- **Symptom:** `npm run dev` fails with exit code 1 during compilation.
- **Potential Cause:** Version mismatch or environment configuration in `package.json` (`next: 16.0.8`, `tailwindcss: ^4`).
- **Impact:** Blocks development and local testing.
- **Recommendation:** Verify if `next@16` is a stable release or if a downgrade to `next@15` is required for production stability.

### 2. Global Redirection Loop (FIXED)
- **Symptom:** Opening any Vercel URL was forcing a redirect to `www.tastico.co.in`.
- **Status:** **Resolved** (Updated `middleware.ts` to exempt `.vercel.app`).

---

## 🟠 Medium Issues (P1)

### 3. Service Card UX: Interrupted Multi-Select
- **Location:** `src/components/home/BookingServicesSection.tsx` (Lines 67-69)
- **Bug:** The `handleCardClick` function triggers a `router.push` after 300ms.
- **Impact:** Users cannot select multiple services (e.g., "Waiter" + "Cleaner") because the first click redirects them to the booking page immediately.
- **Recommendation:** Add a "Select and Continue" button or only redirect if a "Book Now" CTA is clicked, rather than the card itself.

### 4. Asset Placeholder Inconsistency
- **Location:** `src/components/home/BookingServicesSection.tsx` (Line 25)
- **Issue:** The `Cook` service uses `chefs.jpeg`.
- **Impact:** Visual confusion for users.
- **Recommendation:** Assign a dedicated `cook.jpeg` (currently missing from `public/partners/`).

### 5. API Response Status in Middleware
- **Location:** `middleware.ts` (Lines 84, 92, 96, 100, 106)
- **Bug:** Middleware uses `NextResponse.redirect` for unauthorized requests. 
- **Impact:** If an API call (e.g., `/user/api/data`) is made while the session is expired, it returns a 302 redirect to the login page. AJAX clients expect a 401 Unauthorized JSON response.
- **Recommendation:** Check if `pathname.startsWith('/api')` and return a 401 JSON response instead of a redirect.

---

## 🟡 Minor Issues (P2)

### 6. Residual Debug Logs
- **Location:**
  - `src/app/(public)/services/menus/[id]/page.tsx:L14` (`console.log(menu)`)
  - `src/app/api/admin/dashboard/menu/item/ingredient/add/route.ts:L18`
  - `src/app/admin/booking/create/payment/page.tsx:L42`
- **Impact:** Unnecessary browser/server logs in production.
- **Recommendation:** Remove or replace with a proper logging utility (e.g., `pino` or `winston`).

### 7. Middleware Performance (Asset Overhead)
- **Location:** `middleware.ts` (Matcher)
- **Issue:** The current matcher runs the middleware on every JPEG/PNG request in the `public/` folder, despite the manual check for `isProtectedRoute`.
- **Impact:** Unnecessary function execution for static assets.
- **Recommendation:** Update the `matcher` to exclude common image extensions: `\.(?!jpg|jpeg|png|gif|svg|webp|ico).*`.

---

## 🧪 Testing Verification Status
| Bug ID | Description | Status |
| :--- | :--- | :--- |
| B-001 | Vercel Redirection | ✅ Fixed |
| B-002 | Dev Server Exit 1 | 🔍 Investigation Needed |
| B-003 | Service Multi-select | 🛠️ Proposed Fix |
| B-004 | Cook Image Placeholder| 🛠️ Asset Needed |
| B-005 | API 401 vs 302 | 🛠️ Code Change Needed |
