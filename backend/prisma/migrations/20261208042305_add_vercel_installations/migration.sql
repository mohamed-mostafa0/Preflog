-- CreateTable
CREATE TABLE "vercel_installations" (
    "installationId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "teamId" TEXT,

    CONSTRAINT "vercel_installations_pkey" PRIMARY KEY ("installationId")
);

-- CreateIndex
CREATE INDEX "vercel_installations_userId_idx" ON "vercel_installations"("userId");

-- AddForeignKey
ALTER TABLE "vercel_installations" ADD CONSTRAINT "vercel_installations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
