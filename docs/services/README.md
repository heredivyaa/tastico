
---

# # 📦 **SERVICES LAYER — README**

This folder contains **all frontend API service modules**, which communicate with your backend routes under:

```
/api/*
```

Each service file contains clean, reusable functions using the shared API client:

```ts
import api from "@/lib/api";
```

This architecture ensures:

✅ Centralized API handling
✅ Consistent request patterns
✅ Strict typed data contracts
✅ Cleaner frontend UI components

---

# # 📁 **SERVICES FOLDER STRUCTURE**

```
src/services/
│── auth.service.ts
│── user.service.ts
│── partner.service.ts
│── admin.service.ts
│── booking.service.ts
│── city.service.ts
│── menu.service.ts
│── coupon.service.ts
│── offer.service.ts
│── service-category.service.ts
│── event.service.ts
│── rating.service.ts
```

---

# # 📘 **1. auth.service.ts**

Handles all authentication-related actions.

### **Features**

| Function           | Description           |
| ------------------ | --------------------- |
| `login()`          | User/Admin login      |
| `register()`       | Create new user       |
| `sendOtp()`        | Send mobile/email OTP |
| `verifyEmailOtp()` | Verify OTP for email  |
| `otpLogin()`       | Login with OTP        |
| `logout()`         | Clear session         |

### **Example**

```ts
await authService.login({ email, password });
```

---

# # 📘 **2. user.service.ts**

Everything related to logged-in customers.

### **Features**

| Function               | Description         |
| ---------------------- | ------------------- |
| `getProfile()`         | Fetch user profile  |
| `updateProfile()`      | Update profile info |
| `uploadDocuments()`    | Upload KYC          |
| `applyForPartner()`    | Become a partner    |
| `updateApplyRequest()` | Modify request      |

---

# # 📘 **3. partner.service.ts**

Used by partners inside partner dashboard.

### **Features**

| Function                 | Description                 |
| ------------------------ | --------------------------- |
| `getAssignedBookings()`  | Partner’s assigned bookings |
| `updateStatus()`         | REACHED / COMPLETED etc.    |
| `verifyOtp()`            | OTP verification            |
| `completeBooking()`      | Mark completed              |
| `updateProfileRequest()` | Ask admin for changes       |
| `uploadDocuments()`      | Upload documents            |
| `getMenuItems()`         | Items added by partner      |
| `addMenuItem()`          | Add new dish                |

---

# # 📘 **4. admin.service.ts**

Used only inside admin panel.

### **Features**

| Function                | Description      |
| ----------------------- | ---------------- |
| `getStats()`            | Dashboard stats  |
| `getPendingPartners()`  | Verify partners  |
| `getApprovedPartners()` | All approved     |
| `approvePartner()`      | Approve partner  |
| `getPartnerDetails()`   | Complete profile |

---

# # 📘 **5. booking.service.ts**

Customer booking actions + admin booking actions.

### **Features**

| Function                 | Description           |
| ------------------------ | --------------------- |
| `create()`               | User creates booking  |
| `myBookings()`           | View user history     |
| `getOtp()`               | OTP for partner       |
| `list()`                 | Admin booking list    |
| `assignPartner()`        | Admin assigns partner |
| `approveUpdateRequest()` | Approve updates       |

---

# # 📘 **6. city.service.ts**

Admin CRUD + public listing.

### **Features**

| Function   | Description     |
| ---------- | --------------- |
| `list()`   | All cities      |
| `get()`    | Get single city |
| `create()` | Add city        |
| `update()` | Update city     |

### **Example**

```ts
await cityService.create({
  name,
  state,
  district,
  image
});
```

---

# # 📘 **7. menu.service.ts**

Categories, cuisines, menu items.

### **Features**

| Category       | Cuisine       | Menu Item  |
| -------------- | ------------- | ---------- |
| listCategories | listCuisines  | listItems  |
| addCategory    | addCuisine    | addItem    |
| updateCategory | updateCuisine | updateItem |

### **Example**

```ts
await menuService.addCategory({ name, image });
```

---

# # 📘 **8. coupon.service.ts**

Coupon management for admin + user apply.

### **Features**

| Function     | Description           |
| ------------ | --------------------- |
| `list()`     | All coupons           |
| `create()`   | Add coupon            |
| `update()`   | Update coupon         |
| `validate()` | Apply coupon for user |

---

# # 📘 **9. offer.service.ts**

Admin festival/seasonal offers.

### **Features**

| Function   | Description     |
| ---------- | --------------- |
| `list()`   | List all offers |
| `create()` | Create          |
| `update()` | Update          |

---

# # 📘 **10. service-category.service.ts**

Optional service categories for UI dropdowns.

### **Features**

| Function   | Description     |
| ---------- | --------------- |
| `getAll()` | List categories |

---

# # 📘 **11. event.service.ts**

Admin event type pages.

### **Features**

| Function        | Description          |
| --------------- | -------------------- |
| `getEvents()`   | List all event types |
| `getEvent()`    | Get single           |
| `addEvent()`    | Create               |
| `updateEvent()` | Update               |

### **Example**

```ts
await eventService.addEvent({
  name,
  price,
  image,
  iconName
});
```

---

# # 📘 **12. rating.service.ts**

Handles rating + review system.

### **Features**

| Function               | Description            |
| ---------------------- | ---------------------- |
| `addRating()`          | User submits rating    |
| `getMenuItemRatings()` | Menu item rating list  |
| `getPartnerRatings()`  | Partner's rating list  |
| `getStaffRatings()`    | Staff rating list      |
| `listAll()`            | Admin view all ratings |

---

# # 🧠 **How to Use Services (Recommended Pattern)**

### 🔹 **Example inside a component**

```ts
const loadCities = async () => {
  const res = await cityService.list();
  setCities(res.cities);
};
```

### 🔹 **POST/PUT pattern**

```ts
await menuService.updateItem(id, {
  name,
  price,
  image
});
```

---

# # 🏗 Best Practices for Using Services

🚀 **Never call API directly in UI**
Always use services.

🚀 **Service = only API logic**
No UI state, no form handling.

🚀 **Use async/await**
Cleaner and consistent.

🚀 **Each service returns actual data**, not AxiosResponse:

```ts
return (await api.get(...)).data;
```

---
