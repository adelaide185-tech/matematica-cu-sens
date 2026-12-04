-- AlterEnum
ALTER TYPE "Rol" ADD VALUE 'PARINTE';

-- AlterTable
ALTER TABLE "Stapanire" ADD COLUMN     "repetaLa" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "LegaturaParinte" (
    "parinteId" TEXT NOT NULL,
    "elevId" TEXT NOT NULL,
    "creatLa" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LegaturaParinte_pkey" PRIMARY KEY ("parinteId","elevId")
);

-- CreateTable
CREATE TABLE "EvenimentInvatare" (
    "id" TEXT NOT NULL,
    "elevId" TEXT NOT NULL,
    "subiect" TEXT NOT NULL,
    "sursa" TEXT NOT NULL,
    "temaId" TEXT,
    "corect" BOOLEAN NOT NULL,
    "incercari" INTEGER NOT NULL DEFAULT 1,
    "cuAjutor" BOOLEAN NOT NULL DEFAULT false,
    "eroare" TEXT,
    "fapt" TEXT,
    "raspunsDat" TEXT,
    "timpMs" INTEGER NOT NULL DEFAULT 0,
    "la" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EvenimentInvatare_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "LegaturaParinte_elevId_idx" ON "LegaturaParinte"("elevId");

-- CreateIndex
CREATE INDEX "EvenimentInvatare_elevId_la_idx" ON "EvenimentInvatare"("elevId", "la");

-- CreateIndex
CREATE INDEX "EvenimentInvatare_elevId_subiect_idx" ON "EvenimentInvatare"("elevId", "subiect");

-- AddForeignKey
ALTER TABLE "LegaturaParinte" ADD CONSTRAINT "LegaturaParinte_parinteId_fkey" FOREIGN KEY ("parinteId") REFERENCES "Utilizator"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegaturaParinte" ADD CONSTRAINT "LegaturaParinte_elevId_fkey" FOREIGN KEY ("elevId") REFERENCES "Utilizator"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EvenimentInvatare" ADD CONSTRAINT "EvenimentInvatare_elevId_fkey" FOREIGN KEY ("elevId") REFERENCES "Utilizator"("id") ON DELETE CASCADE ON UPDATE CASCADE;
