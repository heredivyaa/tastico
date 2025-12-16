/*
  Warnings:

  - A unique constraint covering the columns `[userImageId]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "userImageId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_userImageId_key" ON "User"("userImageId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_userImageId_fkey" FOREIGN KEY ("userImageId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;
