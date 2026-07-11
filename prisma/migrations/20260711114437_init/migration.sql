-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "evaluatedAt" TIMESTAMP(3),
ADD COLUMN     "formCompleteness" DOUBLE PRECISION,
ADD COLUMN     "fuzzyReason" JSONB,
ADD COLUMN     "fuzzyScore" DOUBLE PRECISION,
ADD COLUMN     "fuzzyStatus" TEXT,
ADD COLUMN     "personalCompleteness" DOUBLE PRECISION;
