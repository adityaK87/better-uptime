/*
  Warnings:

  - Added the required column `created_at` to the `WebsiteTick` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Website" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "WebsiteTick" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL;
