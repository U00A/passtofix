-- CreateTable
CREATE TABLE "StorefrontView" (
    "id" TEXT NOT NULL,
    "storefrontId" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "referrer" TEXT,
    "country" TEXT,
    "city" TEXT,
    "device" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StorefrontView_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BlockInteraction" (
    "id" TEXT NOT NULL,
    "storefrontId" TEXT NOT NULL,
    "blockType" TEXT NOT NULL,
    "blockId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BlockInteraction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnalyticsSession" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "storefrontId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "duration" INTEGER,
    "pageViews" INTEGER NOT NULL DEFAULT 0,
    "interactions" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "AnalyticsSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "StorefrontView_storefrontId_idx" ON "StorefrontView"("storefrontId");

-- CreateIndex
CREATE INDEX "StorefrontView_sessionId_idx" ON "StorefrontView"("sessionId");

-- CreateIndex
CREATE INDEX "StorefrontView_createdAt_idx" ON "StorefrontView"("createdAt");

-- CreateIndex
CREATE INDEX "BlockInteraction_storefrontId_idx" ON "BlockInteraction"("storefrontId");

-- CreateIndex
CREATE INDEX "BlockInteraction_blockType_idx" ON "BlockInteraction"("blockType");

-- CreateIndex
CREATE INDEX "BlockInteraction_action_idx" ON "BlockInteraction"("action");

-- CreateIndex
CREATE INDEX "BlockInteraction_sessionId_idx" ON "BlockInteraction"("sessionId");

-- CreateIndex
CREATE INDEX "BlockInteraction_createdAt_idx" ON "BlockInteraction"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "AnalyticsSession_sessionId_key" ON "AnalyticsSession"("sessionId");

-- CreateIndex
CREATE INDEX "AnalyticsSession_storefrontId_idx" ON "AnalyticsSession"("storefrontId");

-- CreateIndex
CREATE INDEX "AnalyticsSession_sessionId_idx" ON "AnalyticsSession"("sessionId");
