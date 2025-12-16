/*
  Warnings:

  - You are about to drop the column `partnerId` on the `MenuItem` table. All the data in the column will be lost.
  - Added the required column `authorId` to the `MenuItem` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "MenuItem" DROP CONSTRAINT "MenuItem_partnerId_fkey";

-- AlterTable
ALTER TABLE "MenuItem" DROP COLUMN "partnerId",
ADD COLUMN     "authorId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "MenuItem" ADD CONSTRAINT "MenuItem_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
