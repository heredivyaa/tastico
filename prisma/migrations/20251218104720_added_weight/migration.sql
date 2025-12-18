/*
  Warnings:

  - You are about to drop the column `perPersone` on the `MenuItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "MenuItem" DROP COLUMN "perPersone",
ADD COLUMN     "weight" INTEGER;
