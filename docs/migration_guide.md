# PostgreSQL to MongoDB Migration Guide

This guide details the steps to safely migrate your Tastico project from PostgreSQL to MongoDB without data loss.

## 1. Safety & Verification

### Record Count Comparison
Run this script to ensure all records were transferred:
```typescript
const pgCount = await pg.user.count();
const mongoCount = await db.collection('User').countDocuments();
console.log(`User: PG(${pgCount}) vs Mongo(${mongoCount})`);
```

### Relational Integrity Check
Randomly pick 5 bookings and verify their structure in MongoDB:
1. Check if `billBreakdown` is correctly embedded.
2. Check if `customerId` matches the `_id` of the migrated user.
3. Verify `bookingItems` array contains valid `menuItemId` ObjectIds.

## 2. Query Refactoring Examples

### JOIN to Aggregation
**SQL (Prisma PG):**
```typescript
const bookings = await prisma.booking.findMany({
  include: { customer: true, billBreakdown: true }
});
```

**MongoDB Aggregation (Raw):**
```javascript
db.Booking.aggregate([
  {
    $lookup: {
      from: "CustomerProfile",
      localField: "customerId",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" }
]);
```

**Prisma MongoDB (Recommended):**
```typescript
const bookings = await prisma.booking.findMany({
  include: { customer: true } // billBreakdown is now automatic (embedded)
});
```

## 3. Production Migration Strategy

### Safe Strategy: Parallel Database Approach
1. **Prepare Phase**: Deploy the MongoDB instance and run the migration script while PG is still the primary DB.
2. **Sync Phase**: If possible, pause writes or use a CDC (Change Data Capture) tool if the project is extremely high traffic. For this project, a short planned maintenance window is safest.
3. **Switch Phase**: Update `.env` to point `DATABASE_URL` to MongoDB and change Prisma provider to `mongodb`.
4. **Verification**: Run the application and monitor logs.

## 4. Risks & Mitigations

| Risk | Mitigation |
| :--- | :--- |
| **Data Type Mismatch** | The migration script explicitly converts UUIDs to ObjectIds. |
| **Relationship Breakdown** | We use a central `idMap` to track and replace all foreign keys. |
| **Partial Migration** | The script uses a topological order (parents before children). If it fails, you can wipe the Mongo DB and restart. |
| **Query Performance** | We embedded high-frequency joined data (like `billBreakdown`) to minimize lookups. |

## 5. Rollback Plan
1. Revert `.env` `DATABASE_URL` to the PostgreSQL connection string.
2. Revert `schema.prisma` provider to `postgresql`.
3. Re-generate Prisma client: `npx prisma generate`.
4. Restart the application.
