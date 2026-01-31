/*
  Warnings:

  - You are about to drop the column `businessId` on the `Booking` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_businessId_fkey";

-- DropForeignKey
ALTER TABLE "Booking" DROP CONSTRAINT "Booking_serviceId_fkey";

-- DropIndex
DROP INDEX "Booking_businessId_idx";

-- AlterTable
ALTER TABLE "Booking" DROP COLUMN "businessId",
ADD COLUMN     "businessProfileId" TEXT,
ADD COLUMN     "businessServiceId" TEXT;

-- CreateIndex
CREATE INDEX "Booking_businessProfileId_idx" ON "Booking"("businessProfileId");

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_businessProfileId_fkey" FOREIGN KEY ("businessProfileId") REFERENCES "BusinessProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_businessServiceId_fkey" FOREIGN KEY ("businessServiceId") REFERENCES "BusinessService"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE SET NULL ON UPDATE CASCADE;
