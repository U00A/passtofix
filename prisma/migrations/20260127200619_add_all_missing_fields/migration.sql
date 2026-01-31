-- CreateEnum
CREATE TYPE "InstallmentStatus" AS ENUM ('PENDING', 'ACTIVE', 'COMPLETED', 'DEFAULTED', 'CANCELLED');

-- AlterTable
ALTER TABLE "BusinessProfile" ADD COLUMN     "themeConfig" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "ageGroup" TEXT,
ADD COLUMN     "birthDate" TIMESTAMP(3),
ADD COLUMN     "interests" TEXT[];

-- CreateTable
CREATE TABLE "InstallmentPlan" (
    "id" TEXT NOT NULL,
    "marketplaceItemId" TEXT NOT NULL,
    "buyerId" TEXT NOT NULL,
    "sellerId" TEXT NOT NULL,
    "totalAmount" INTEGER NOT NULL,
    "downPayment" INTEGER NOT NULL,
    "monthlyPayment" INTEGER NOT NULL,
    "numberOfMonths" INTEGER NOT NULL,
    "status" "InstallmentStatus" NOT NULL DEFAULT 'PENDING',
    "currentMonth" INTEGER NOT NULL DEFAULT 0,
    "approvedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "defaultedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstallmentPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstallmentPayment" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "monthNumber" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidDate" TIMESTAMP(3),
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "paymentId" TEXT,
    "lateFee" INTEGER,
    "reminderSentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstallmentPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "InstallmentPlan_buyerId_idx" ON "InstallmentPlan"("buyerId");

-- CreateIndex
CREATE INDEX "InstallmentPlan_sellerId_idx" ON "InstallmentPlan"("sellerId");

-- CreateIndex
CREATE INDEX "InstallmentPlan_marketplaceItemId_idx" ON "InstallmentPlan"("marketplaceItemId");

-- CreateIndex
CREATE INDEX "InstallmentPlan_status_idx" ON "InstallmentPlan"("status");

-- CreateIndex
CREATE UNIQUE INDEX "InstallmentPayment_paymentId_key" ON "InstallmentPayment"("paymentId");

-- CreateIndex
CREATE INDEX "InstallmentPayment_planId_idx" ON "InstallmentPayment"("planId");

-- CreateIndex
CREATE INDEX "InstallmentPayment_status_idx" ON "InstallmentPayment"("status");

-- CreateIndex
CREATE INDEX "InstallmentPayment_dueDate_idx" ON "InstallmentPayment"("dueDate");

-- CreateIndex
CREATE INDEX "MarketplaceItem_title_idx" ON "MarketplaceItem"("title");

-- CreateIndex
CREATE INDEX "MarketplaceItem_condition_idx" ON "MarketplaceItem"("condition");

-- CreateIndex
CREATE INDEX "MarketplaceItem_viewCount_idx" ON "MarketplaceItem"("viewCount");

-- CreateIndex
CREATE INDEX "Problem_title_idx" ON "Problem"("title");

-- CreateIndex
CREATE INDEX "Problem_viewCount_idx" ON "Problem"("viewCount");

-- CreateIndex
CREATE INDEX "Problem_communeId_idx" ON "Problem"("communeId");

-- CreateIndex
CREATE INDEX "User_isExpert_expertVerified_idx" ON "User"("isExpert", "expertVerified");

-- AddForeignKey
ALTER TABLE "InstallmentPlan" ADD CONSTRAINT "InstallmentPlan_marketplaceItemId_fkey" FOREIGN KEY ("marketplaceItemId") REFERENCES "MarketplaceItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstallmentPlan" ADD CONSTRAINT "InstallmentPlan_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstallmentPlan" ADD CONSTRAINT "InstallmentPlan_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstallmentPayment" ADD CONSTRAINT "InstallmentPayment_planId_fkey" FOREIGN KEY ("planId") REFERENCES "InstallmentPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstallmentPayment" ADD CONSTRAINT "InstallmentPayment_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "Payment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
