-- CreateEnum
CREATE TYPE "PetType" AS ENUM ('CAT', 'SMALL_DOG', 'LARGE_DOG', 'OTHER');

-- CreateEnum
CREATE TYPE "ServiceType" AS ENUM ('BASIC_GROOMING', 'STYLING', 'COAT_CARE', 'CONSULTATION');

-- CreateTable
CREATE TABLE "Booking" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "phone" VARCHAR(30) NOT NULL,
    "petType" "PetType" NOT NULL,
    "service" "ServiceType" NOT NULL,
    "note" VARCHAR(500),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Booking_createdAt_idx" ON "Booking"("createdAt");
