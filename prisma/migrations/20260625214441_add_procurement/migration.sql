/*
  Warnings:

  - You are about to drop the column `cost` on the `Procurement` table. All the data in the column will be lost.
  - Added the required column `category` to the `Procurement` table without a default value. This is not possible if the table is not empty.
  - Added the required column `createdBy` to the `Procurement` table without a default value. This is not possible if the table is not empty.
  - Added the required column `department` to the `Procurement` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estimatedCost` to the `Procurement` table without a default value. This is not possible if the table is not empty.
  - Added the required column `unit` to the `Procurement` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Procurement" DROP COLUMN "cost",
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "createdBy" TEXT NOT NULL,
ADD COLUMN     "department" TEXT NOT NULL,
ADD COLUMN     "estimatedCost" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "unit" TEXT NOT NULL;
