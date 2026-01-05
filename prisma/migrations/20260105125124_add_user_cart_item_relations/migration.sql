-- CreateEnum
CREATE TYPE "CartItemType" AS ENUM ('PARTNER', 'MENU_ITEM', 'EVENT_TYPE');

-- CreateTable
CREATE TABLE "UserCartItem" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "CartItemType" NOT NULL,
    "partnerId" TEXT,
    "menuItemId" TEXT,
    "eventTypeId" TEXT,
    "quantity" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "UserCartItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserCartItem_userId_type_idx" ON "UserCartItem"("userId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "UserCartItem_userId_partnerId_key" ON "UserCartItem"("userId", "partnerId");

-- CreateIndex
CREATE UNIQUE INDEX "UserCartItem_userId_menuItemId_key" ON "UserCartItem"("userId", "menuItemId");

-- CreateIndex
CREATE UNIQUE INDEX "UserCartItem_userId_eventTypeId_key" ON "UserCartItem"("userId", "eventTypeId");

-- AddForeignKey
ALTER TABLE "UserCartItem" ADD CONSTRAINT "UserCartItem_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCartItem" ADD CONSTRAINT "UserCartItem_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "PartnerProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCartItem" ADD CONSTRAINT "UserCartItem_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCartItem" ADD CONSTRAINT "UserCartItem_eventTypeId_fkey" FOREIGN KEY ("eventTypeId") REFERENCES "EventType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
