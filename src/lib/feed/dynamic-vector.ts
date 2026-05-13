import prisma from "@/lib/prisma";

/**
 * Nudges a user's search vector towards a piece of content they interacted with.
 * This creates a dynamic, evolving "brain" for the user that powers their feed.
 * 
 * @param userId The ID of the user
 * @param contentId The ID of the problem or marketplace item
 * @param contentType Whether it's a 'problem' or 'marketplace' item
 * @param weight The strength of the nudge (0.0 to 1.0). Default is 0.05 (5%)
 */
export async function nudgeUserVector(
  userId: string,
  contentId: string,
  contentType: 'problem' | 'marketplace',
  weight: number = 0.05
) {
  try {
    // 1. Get the content's embedding
    const tableName = contentType === 'problem' ? 'Problem' : 'MarketplaceItem';
    
    const contentResult = await prisma.$queryRawUnsafe<Array<{ embedding: string | null }>>(
      `SELECT embedding::text FROM "${tableName}" WHERE id = $1`,
      contentId
    );

    if (!contentResult || contentResult.length === 0 || !contentResult[0].embedding) {
      console.warn(`[DynamicVector] No embedding found for ${contentType} ${contentId}`);
      return;
    }

    const contentVectorStr = contentResult[0].embedding;

    // 2. Get the user's current search vector
    const userResult = await prisma.$queryRawUnsafe<Array<{ searchVector: string | null }>>(
      `SELECT "searchVector"::text FROM "User" WHERE id = $1`,
      userId
    );

    let finalVectorStr: string;

    if (!userResult || userResult.length === 0 || !userResult[0].searchVector) {
      // If user has no vector yet, just use the content vector as a starting point
      finalVectorStr = contentVectorStr;
    } else {
      // Perform vector nudge: userVector = (userVector * (1 - weight)) + (contentVector * weight)
      const userVectorStr = userResult[0].searchVector;
      
      const userVector = parseVector(userVectorStr);
      const contentVector = parseVector(contentVectorStr);
      
      // Safety check for dimensions
      if (userVector.length !== contentVector.length) {
        console.error(`[DynamicVector] Dimension mismatch: user(${userVector.length}) vs content(${contentVector.length})`);
        return;
      }

      const updatedVector = userVector.map((val, i) => 
        (val * (1 - weight)) + (contentVector[i] * weight)
      );
      
      finalVectorStr = `[${updatedVector.join(',')}]`;
    }

    // 3. Save the updated vector
    await prisma.$executeRawUnsafe(
      `UPDATE "User" SET "searchVector" = $1::vector WHERE id = $2`,
      finalVectorStr,
      userId
    );

    console.log(`[DynamicVector] Updated brain for user ${userId} based on ${contentType} ${contentId}`);
  } catch (error) {
    console.error("[DynamicVector] Failed to nudge user vector:", error);
  }
}

/**
 * Initialize a user's vector based on their interests
 */
export async function initializeUserVector(userId: string, interests: string[]) {
  if (interests.length === 0) return;

  try {
    const { default: EmbeddingEngine } = await import("@/lib/ai/embedding-engine");
    const userBrainContext = `Content related to ${interests.join(', ')}.`;
    const vector = await EmbeddingEngine.generateEmbedding(userBrainContext);
    const vectorStr = `[${vector.join(',')}]`;

    await prisma.$executeRawUnsafe(
      `UPDATE "User" SET "searchVector" = $1::vector WHERE id = $2`,
      vectorStr,
      userId
    );
    
    console.log(`[DynamicVector] Initialized brain for user ${userId}`);
  } catch (error) {
    console.error("[DynamicVector] Failed to initialize user vector:", error);
  }
}

function parseVector(vectorStr: string): number[] {
  // pgvector returns vectors as "[0.1,0.2,...]"
  return vectorStr
    .replace('[', '')
    .replace(']', '')
    .split(',')
    .map(Number);
}
