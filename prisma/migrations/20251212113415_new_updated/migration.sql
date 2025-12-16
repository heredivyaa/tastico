/*
  Warnings:

  - Added the required column `price` to the `EventType` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weight` to the `MenuItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "EventType" ADD COLUMN     "price" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "weight" INTEGER NOT NULL;
