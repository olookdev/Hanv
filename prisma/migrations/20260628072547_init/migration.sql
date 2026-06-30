-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('PENDING', 'APPROVED', 'FINISHED');

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL,
    "namaPemesan" TEXT NOT NULL,
    "namaInstansi" TEXT,
    "nomorTelepon" TEXT NOT NULL,
    "sablonBordir" TEXT NOT NULL,
    "kodeWarna" TEXT,
    "jenisFont" TEXT,
    "kancing" TEXT,
    "resleting" TEXT,
    "furing" TEXT,
    "kantong" TEXT,
    "linkDesain" TEXT,
    "keterangan" TEXT,
    "kategori" TEXT NOT NULL,
    "produk" TEXT NOT NULL,
    "qtyMerch" INTEGER,
    "status" "OrderStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderItem" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "lengan" TEXT,
    "ukuran" TEXT NOT NULL,
    "qty" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PersonalData" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "lengan" TEXT,
    "ukuran" TEXT,
    "nama" TEXT,
    "nomor" TEXT,
    "jabatan" TEXT,
    "itemIndex" INTEGER,

    CONSTRAINT "PersonalData_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");

-- CreateIndex
CREATE INDEX "PersonalData_orderId_idx" ON "PersonalData"("orderId");

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonalData" ADD CONSTRAINT "PersonalData_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
