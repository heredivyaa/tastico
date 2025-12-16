

---

# 🍽️ HomeChef – Staffing & Catering Booking Platform

### **Prisma + PostgreSQL | Enterprise-Grade Database Schema**

---

## 📘 Project Overview

**HomeChef** is a scalable, multi-role staffing and catering booking platform that connects **customers** with verified **service partners** such as chefs, cooks, bartenders, waiters, and cleaners.

The system is designed with **enterprise-level architecture**, supporting:

* Multi-partner bookings
* OTP-secured workflows
* Ingredient procurement & delivery
* Payments, offers, coupons
* Ratings, reviews, notifications, and audit trails

This repository contains the **complete Prisma schema** for the platform, optimized for **PostgreSQL**.

---

## 👥 User Roles

| Role         | Description                                      |
| ------------ | ------------------------------------------------ |
| **Customer** | Books services and events                        |
| **Partner**  | Provides services (Chef, Cook, Bartender, etc.)  |
| **Admin**    | Manages approvals, assignments, disputes, offers |

---

## 🧩 Core Modules

* Partner onboarding & KYC verification
* Menu & cuisine management
* Booking engine with multi-partner support
* OTP-based arrival verification
* Ingredient request & delivery tracking
* Razorpay payment integration
* Ratings & reviews
* Notifications & audit logging

---

## 🗂️ Database Architecture

* **ORM**: Prisma
* **Database**: PostgreSQL
* **Design**: Fully normalized
* **Scalability**: Microservice-ready
* **Security**: OTP + role-based access

---

## 🧍 User & Profile Models

### `User`

Root authentication entity.

**Key Features**

* Email & phone authentication
* Role-based access (Customer / Partner / Admin)
* Profile image support
* Notifications & audit logs

**Relations**

* 1:1 → CustomerProfile
* 1:1 → PartnerProfile
* 1:M → ProfileUpdateRequest
* 1:M → Booking (assigned by admin)

---

### `CustomerProfile`

Stores customer-specific data.

**Includes**

* Single address
* Bookings
* Ratings given by the customer

---

### `PartnerProfile`

Core partner entity.

**Includes**

* Service categories (Chef, Cook, etc.)
* Skills & experience
* Multiple addresses
* Document verification
* Ingredient requests
* Assigned bookings
* Ratings & reviews

---

## 📄 Partner Verification

### `PartnerDocuments`

Stores verified documents:

* Aadhaar (front & back)
* Certification images
* Bank & tax details

Each document is **strictly mapped 1:1** with an image.

---

## 🖼️ Image System

### `Image`

Reusable image model used across:

* Cities
* Cuisines
* Menu categories
* Menu items
* Event types
* Partner documents
* User profile images
* Hero banners

---

## 🏙️ Location Management

### `City`

Supports:

* City-specific bookings
* Partner locations
* Customer addresses
* Offers & promotions

---

## 🎁 Discounts & Promotions

### `Offer`

Automatically applied discounts based on:

* City
* Service category
* Minimum booking amount

### `Coupon`

User-entered discount codes with:

* Expiry
* Max usage per user
* Booking constraints

---

## 🎉 Event System

### `EventType`

Used for event-based bookings such as:

* Birthday
* Wedding
* House party
* Corporate events

Supports images, icons, and pricing.

---

## 🍽️ Menu System

### Entities

* `Cuisine`
* `MenuCategory`
* `MenuItem`
* `MenuItemPriceHistory`

**Features**

* Partner-created menu items
* Price history tracking
* Ingredient requirements
* Ratings & reviews

---

## 📦 Ingredient & Delivery System

### Models

* `IngredientRequirement`
* `IngredientRequest`
* `IngredientRequestItem`
* `DeliveryAssignment`

Tracks the **complete ingredient lifecycle** from request to delivery.

---

## 📅 Booking Engine

### `Booking`

Central entity of the platform.

**Supports**

* Multi-partner assignments
* Event types
* Coupons & offers
* OTP verification
* Status history
* Ingredient requests
* Payments
* Ratings & reviews

---

### `BookingPartner`

Enables **many-to-many** relationship between bookings and partners.

---

## 👨‍🍳 Staff Management

### Models

* `Staff`
* `StaffAssignment`

Allows partners to assign staff members to bookings with ratings.

---

## 💸 Payments & Registration

### `Payment`

Handles:

* Booking payments
* Partner registration payments

### `PartnerRegistration`

Stores onboarding payment and approval status.

---

## 🔐 OTP System

| Model        | Purpose                      |
| ------------ | ---------------------------- |
| `OTP`        | Login / verification         |
| `BookingOTP` | Partner arrival verification |

---

## ⭐ Ratings & Reviews

### `Rating`

Supports ratings for:

* Partner
* Staff
* Menu item
* Booking
* Customer (optional)

### `Review`

Optional text review attached 1:1 to a rating.

---

## 🔔 Notifications & Audit Logs

### `Notification`

Stores user-specific notifications.

### `AuditLog`

Tracks sensitive admin actions:

* Partner approvals
* Booking assignments
* Coupon creation
* User blocking

---

## 🏁 Relationship Summary

### 1:1

* User → CustomerProfile
* User → PartnerProfile
* PartnerProfile → PartnerDocuments
* Booking → BookingOTP
* PartnerRegistration → Payment

### 1:M

* Customer → Bookings
* Partner → MenuItems
* Booking → StatusHistory

### M:N

* Booking ↔ Partner
* MenuItem ↔ Ratings

---

## 🚀 Why This Schema Is Enterprise-Ready

✔ Fully normalized
✔ Clear role separation
✔ No circular dependencies
✔ OTP-secured workflows
✔ Multi-partner bookings
✔ Scalable ingredient system
✔ Payment & audit-ready
✔ Microservice-friendly

---

## 🛠️ Tech Stack

* **Backend**: Node.js, Prisma
* **Database**: PostgreSQL
* **Payments**: Razorpay
* **Authentication**: OTP + JWT
* **Architecture**: Modular & scalable

---

## 📌 Author

**Rohit Kumar**
Backend & Full-Stack Developer
Specialized in **MERN, Prisma, Scalable System Design**

---
