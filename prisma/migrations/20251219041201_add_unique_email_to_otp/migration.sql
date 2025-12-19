/*
  Warnings:

  - Made the column `email` on table `OTP` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "OTP" ALTER COLUMN "email" SET NOT NULL;
