/*
  Warnings:

  - The values [PENDING,PREPARING] on the enum `BookingStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `createdAt` on the `BookingOTP` table. All the data in the column will be lost.
  - You are about to drop the column `otp` on the `BookingOTP` table. All the data in the column will be lost.
  - You are about to drop the column `verifiedAt` on the `BookingOTP` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `MenuItem` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[bookingId,partnerId]` on the table `BookingPartner` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `addressLine1` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookingDate` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endTime` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `guestCount` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `serviceCategory` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startTime` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `arrivalOTP` to the `BookingOTP` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiresAt` to the `BookingOTP` table without a default value. This is not possible if the table is not empty.
  - Added the required column `perPersone` to the `MenuItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "BookingStatus_new" AS ENUM ('PAYMENT_PENDING', 'PENDING_ASSIGNMENT', 'CONFIRMED', 'REACHED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'FAILED');
ALTER TABLE "public"."Booking" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Booking" ALTER COLUMN "status" TYPE "BookingStatus_new" USING ("status"::text::"BookingStatus_new");
ALTER TABLE "BookingStatusHistory" ALTER COLUMN "status" TYPE "BookingStatus_new" USING ("status"::text::"BookingStatus_new");
ALTER TYPE "BookingStatus" RENAME TO "BookingStatus_old";
ALTER TYPE "BookingStatus_new" RENAME TO "BookingStatus";
DROP TYPE "public"."BookingStatus_old";
ALTER TABLE "Booking" ALTER COLUMN "status" SET DEFAULT 'PAYMENT_PENDING';
COMMIT;

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "addressLine1" TEXT NOT NULL,
ADD COLUMN     "addressLine2" TEXT,
ADD COLUMN     "bookingDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "chooseStaff" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "endTime" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "guestCount" INTEGER NOT NULL,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "serviceCategory" "ServiceCategory" NOT NULL,
ADD COLUMN     "startTime" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'PAYMENT_PENDING';

-- AlterTable
ALTER TABLE "BookingOTP" DROP COLUMN "createdAt",
DROP COLUMN "otp",
DROP COLUMN "verifiedAt",
ADD COLUMN     "arrivalOTP" TEXT NOT NULL,
ADD COLUMN     "arrivalUsed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "completionOTP" TEXT,
ADD COLUMN     "completionUsed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "expiresAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "BookingPartner" ADD COLUMN     "assignedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "MenuItem" DROP COLUMN "weight",
ADD COLUMN     "perPersone" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BookingPartner_bookingId_partnerId_key" ON "BookingPartner"("bookingId", "partnerId");
