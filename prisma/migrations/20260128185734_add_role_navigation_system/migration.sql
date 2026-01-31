/*
  Warnings:

  - A unique constraint covering the columns `[sku]` on the table `MarketplaceItem` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "MarketplaceItem" ADD COLUMN     "barcode" TEXT,
ADD COLUMN     "lowStockThreshold" INTEGER NOT NULL DEFAULT 5,
ADD COLUMN     "sku" TEXT,
ADD COLUMN     "stockQuantity" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "stockStatus" TEXT NOT NULL DEFAULT 'in_stock',
ADD COLUMN     "trackInventory" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "activeListingsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "lastUsageReset" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "onboardingCompleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "problemsThisMonth" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "ExpertProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "professionalTitle" TEXT,
    "yearsExperience" INTEGER,
    "specializations" TEXT[],
    "bio" TEXT,
    "certifications" JSONB,
    "workingHours" JSONB,
    "timeZone" TEXT NOT NULL DEFAULT 'Africa/Algiers',
    "maxBookingsPerDay" INTEGER NOT NULL DEFAULT 5,
    "bookingBuffer" INTEGER NOT NULL DEFAULT 15,
    "baseRate" INTEGER,
    "platformCommission" DOUBLE PRECISION NOT NULL DEFAULT 0.15,
    "payoutMethod" TEXT,
    "payoutDetails" JSONB,
    "isProfileComplete" BOOLEAN NOT NULL DEFAULT false,
    "completionSteps" JSONB,
    "totalBookings" INTEGER NOT NULL DEFAULT 0,
    "totalRevenue" INTEGER NOT NULL DEFAULT 0,
    "profileViews" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExpertProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "profileId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "duration" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "deliveryMethod" TEXT NOT NULL DEFAULT 'video',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "maxBookingsPerWeek" INTEGER,
    "requiresApproval" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ExpertProfile_userId_key" ON "ExpertProfile"("userId");

-- CreateIndex
CREATE INDEX "ExpertProfile_userId_idx" ON "ExpertProfile"("userId");

-- CreateIndex
CREATE INDEX "ExpertProfile_isProfileComplete_idx" ON "ExpertProfile"("isProfileComplete");

-- CreateIndex
CREATE INDEX "Service_profileId_idx" ON "Service"("profileId");

-- CreateIndex
CREATE INDEX "Service_isActive_idx" ON "Service"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "MarketplaceItem_sku_key" ON "MarketplaceItem"("sku");

-- AddForeignKey
ALTER TABLE "ExpertProfile" ADD CONSTRAINT "ExpertProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Service" ADD CONSTRAINT "Service_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "ExpertProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
