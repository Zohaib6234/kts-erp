/*
  Warnings:

  - A unique constraint covering the columns `[registration]` on the table `Bus` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `company` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `manufactureYear` to the `Bus` table without a default value. This is not possible if the table is not empty.
  - Added the required column `model` to the `Bus` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Bus" ADD COLUMN     "company" TEXT NOT NULL,
ADD COLUMN     "manufactureYear" INTEGER NOT NULL,
ADD COLUMN     "model" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Bus_registration_key" ON "Bus"("registration");
