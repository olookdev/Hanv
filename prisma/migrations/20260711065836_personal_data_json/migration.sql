/*
  Warnings:

  - You are about to drop the column `jabatan` on the `PersonalData` table. All the data in the column will be lost.
  - You are about to drop the column `nama` on the `PersonalData` table. All the data in the column will be lost.
  - You are about to drop the column `nomor` on the `PersonalData` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "PersonalData" DROP COLUMN "jabatan",
DROP COLUMN "nama",
DROP COLUMN "nomor",
ADD COLUMN     "fields" JSONB;
