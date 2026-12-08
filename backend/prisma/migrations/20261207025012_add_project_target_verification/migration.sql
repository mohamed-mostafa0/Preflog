-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "verificationToken" TEXT,
ADD COLUMN     "verifiedAt" TIMESTAMP(3);
