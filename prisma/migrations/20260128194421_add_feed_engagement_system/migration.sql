-- CreateTable
CREATE TABLE "FeedView" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "problemId" TEXT,
    "itemId" TEXT,
    "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "duration" INTEGER,

    CONSTRAINT "FeedView_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeedInteraction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "problemId" TEXT,
    "itemId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FeedInteraction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeedPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "showProblems" BOOLEAN NOT NULL DEFAULT true,
    "showMarketplace" BOOLEAN NOT NULL DEFAULT true,
    "preferredCategories" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "hiddenCategories" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "preferredWilayas" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "minPrice" INTEGER,
    "maxPrice" INTEGER,
    "maxContentAge" INTEGER NOT NULL DEFAULT 30,
    "recencyWeight" DOUBLE PRECISION NOT NULL DEFAULT 0.3,
    "popularityWeight" DOUBLE PRECISION NOT NULL DEFAULT 0.3,
    "relevanceWeight" DOUBLE PRECISION NOT NULL DEFAULT 0.4,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FeedPreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FeedView_userId_idx" ON "FeedView"("userId");

-- CreateIndex
CREATE INDEX "FeedView_problemId_idx" ON "FeedView"("problemId");

-- CreateIndex
CREATE INDEX "FeedView_itemId_idx" ON "FeedView"("itemId");

-- CreateIndex
CREATE INDEX "FeedView_viewedAt_idx" ON "FeedView"("viewedAt");

-- CreateIndex
CREATE INDEX "FeedInteraction_userId_type_idx" ON "FeedInteraction"("userId", "type");

-- CreateIndex
CREATE INDEX "FeedInteraction_problemId_idx" ON "FeedInteraction"("problemId");

-- CreateIndex
CREATE INDEX "FeedInteraction_itemId_idx" ON "FeedInteraction"("itemId");

-- CreateIndex
CREATE INDEX "FeedInteraction_createdAt_idx" ON "FeedInteraction"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "FeedInteraction_userId_type_problemId_key" ON "FeedInteraction"("userId", "type", "problemId");

-- CreateIndex
CREATE UNIQUE INDEX "FeedInteraction_userId_type_itemId_key" ON "FeedInteraction"("userId", "type", "itemId");

-- CreateIndex
CREATE UNIQUE INDEX "FeedPreference_userId_key" ON "FeedPreference"("userId");

-- AddForeignKey
ALTER TABLE "FeedView" ADD CONSTRAINT "FeedView_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedView" ADD CONSTRAINT "FeedView_problemId_fkey" FOREIGN KEY ("problemId") REFERENCES "Problem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedView" ADD CONSTRAINT "FeedView_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "MarketplaceItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedInteraction" ADD CONSTRAINT "FeedInteraction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedInteraction" ADD CONSTRAINT "FeedInteraction_problemId_fkey" FOREIGN KEY ("problemId") REFERENCES "Problem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedInteraction" ADD CONSTRAINT "FeedInteraction_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "MarketplaceItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeedPreference" ADD CONSTRAINT "FeedPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
