
---

# 🍽️ **HomeChef – Staffing & Catering Booking Platform**

### **Prisma + PostgreSQL | Enterprise-Grade Database Schema**

---

## 📘 Project Overview

**HomeChef** is a scalable, multi-role **staffing and catering booking platform** that connects **customers** with verified **service partners** such as **chefs, cooks, bartenders, waiters, and cleaners**.

The platform is designed with **enterprise-grade architecture**, supporting real-world operational flows similar to **Urban Company / large on-demand staffing systems**.

### Key Capabilities

* Multi-partner booking support
* OTP-secured service workflows
* Ingredient procurement & delivery tracking
* Razorpay payment integration
* Offers, coupons & promotions
* Ratings, reviews, notifications & audit logs

This repository contains the **complete Prisma schema**, optimized for **PostgreSQL**, following **clean, normalized, and scalable design principles**.

---

## 👥 User Roles

| Role         | Description                                      |
| ------------ | ------------------------------------------------ |
| **Customer** | Books services, events, and menus                |
| **Partner**  | Provides services (Chef, Cook, Bartender, etc.)  |
| **Admin**    | Manages approvals, assignments, offers, disputes |

---

## 🧩 Core Platform Modules

* Partner onboarding & KYC verification
* Menu, cuisine & pricing management
* Booking engine with multi-partner assignment
* OTP-based arrival & completion verification
* Ingredient request & delivery lifecycle
* Razorpay payment handling
* Ratings & reviews system
* Notifications & audit logging

---

## 🗂️ Database Architecture

* **ORM**: Prisma
* **Database**: PostgreSQL
* **Design**: Fully normalized
* **Scalability**: Microservice-ready
* **Security**: OTP-based verification + role-based access

---

## 🧍 User & Profile Models

### `User`

Root authentication and authorization entity.

#### Key Features

* Email & phone based authentication
* Role-based access (Customer / Partner / Admin)
* Profile image support
* Notifications & audit logs

#### Relationships

* **1:1** → CustomerProfile
* **1:1** → PartnerProfile
* **1:M** → ProfileUpdateRequest
* **1:M** → Booking (assigned by admin)

---

### `CustomerProfile`

Stores customer-specific information.

**Includes**

* Address reference
* Customer bookings
* Ratings given by the customer

---

### `PartnerProfile`

Core service provider entity.

**Includes**

* Service categories (Chef, Cook, etc.)
* Skills & experience
* Multiple addresses
* KYC document verification
* Ingredient requests
* Assigned bookings
* Ratings & reviews

---

## 📄 Partner Verification

### `PartnerDocuments`

Stores verified partner documents:

* Aadhaar (front & back)
* Certification images
* Bank & tax details

Each document is **strictly mapped 1:1** with an `Image` record for consistency and reuse.

---

## 🖼️ Image Management System

### `Image`

A centralized, reusable image model used across:

* Cities
* Cuisines
* Menu categories
* Menu items
* Event types
* Partner documents
* User profile images
* Homepage hero banners

---

## 🏙️ Location Management

### `City`

Supports:

* City-specific bookings
* Partner operating locations
* Customer addresses
* City-based offers & promotions

---

## 🎁 Discounts & Promotions

### `Offer`

Automatically applied discounts based on:

* City
* Service category
* Minimum booking amount

### `Coupon`

User-entered discount codes supporting:

* Expiry date
* Max usage per user
* Booking-level constraints

---

## 🎉 Event Management

### `EventType`

Used for event-based bookings such as:

* Birthday parties
* Weddings
* House parties
* Corporate events

Supports images, icons, descriptions, and pricing.

---

## 🍽️ Menu Management System

### Core Entities

* `Cuisine`
* `MenuCategory`
* `MenuItem`
* `MenuItemPriceHistory`

### Features

* Partner-created menu items
* Historical price tracking
* Ingredient requirements per item
* Ratings & reviews

---

## 📦 Ingredient & Delivery System

### Models

* `IngredientRequirement`
* `IngredientRequest`
* `IngredientRequestItem`
* `DeliveryAssignment`

Tracks the **complete ingredient lifecycle** from request creation to final delivery.

---

## 📅 Booking Engine

### `Booking`

The **central entity** of the platform.

#### Supports

* Multi-partner assignments
* Event types
* Coupons & offers
* OTP-secured arrival & completion
* Booking status history
* Ingredient requests
* Payments
* Ratings & reviews

---

### `BookingPartner`

Implements a **many-to-many relationship** between bookings and partners, enabling multi-staff assignments.

---

## 👨‍🍳 Staff Management

### Models

* `Staff`
* `StaffAssignment`

Allows partners to assign individual staff members to bookings with performance tracking and ratings.

---

## 💸 Payments & Partner Registration

### `Payment`

Handles:

* Customer booking payments
* Partner registration payments

### `PartnerRegistration`

Stores onboarding payment reference and admin approval status.

---

## 🔐 OTP System

| Model        | Purpose                                           |
| ------------ | ------------------------------------------------- |
| `OTP`        | Login & user verification                         |
| `BookingOTP` | Partner arrival & service completion verification |

---

## ⭐ Ratings & Reviews

### `Rating`

Supports ratings for:

* Partner
* Staff
* Menu item
* Booking

### `Review`

Optional text review linked **1:1** with a rating.

---

## 🔔 Notifications & Audit Logs

### `Notification`

Stores user-specific system notifications.

### `AuditLog`

Tracks sensitive actions such as:

* Partner approvals
* Booking assignments
* Coupon creation
* Administrative changes

---

## 🏁 Relationship Summary

### One-to-One (1:1)

* User → CustomerProfile
* User → PartnerProfile
* PartnerProfile → PartnerDocuments
* Booking → BookingOTP
* PartnerRegistration → Payment

### One-to-Many (1:M)

* Customer → Bookings
* Partner → MenuItems
* Booking → StatusHistory

### Many-to-Many (M:N)

* Booking ↔ Partner
* MenuItem ↔ Ratings

---

## 🚀 Why This Schema Is Enterprise-Ready

✔ Fully normalized database design
✔ Clear role separation
✔ No circular dependencies
✔ OTP-secured workflows
✔ Multi-partner booking support
✔ Scalable ingredient & delivery system
✔ Payment & audit-ready
✔ Microservice-friendly architecture

---

## 🛠️ Tech Stack

* **Backend**: Node.js, Prisma
* **Database**: PostgreSQL
* **Payments**: Razorpay
* **Authentication**: OTP + JWT
* **Architecture**: Modular, scalable, production-ready

---

## 📌 Author

**Rohit Kumar**
Backend & Full-Stack Developer
Specialized in **MERN, Prisma & Scalable System Design**

---
