/*
  Warnings:

  - Added the required column `description` to the `Consultation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `topic` to the `Consultation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Consultation" ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "topic" TEXT NOT NULL;
