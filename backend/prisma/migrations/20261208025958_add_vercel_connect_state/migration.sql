-- CreateTable
CREATE TABLE "vercel_connect_states" (
    "stateHash" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vercel_connect_states_pkey" PRIMARY KEY ("stateHash")
);

-- AddForeignKey
ALTER TABLE "vercel_connect_states" ADD CONSTRAINT "vercel_connect_states_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
