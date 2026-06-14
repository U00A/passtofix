import { Prisma, PrismaClient } from '@prisma/client';

const COMETCHAT_APP_ID = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID || '';
const COMETCHAT_REGION = process.env.NEXT_PUBLIC_COMETCHAT_REGION || '';
const COMETCHAT_API_KEY = process.env.COMETCHAT_API_KEY || process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY || '';

/**
 * Ensures a user exists on CometChat via the REST API (server-side).
 * This is critical for consultation chats — both the customer and expert
 * must exist on CometChat BEFORE the client tries to open a conversation.
 */
async function ensureCometChatUserViaREST(uid: string, name: string, avatarUrl?: string) {
  if (!COMETCHAT_APP_ID || !COMETCHAT_REGION || !COMETCHAT_API_KEY) {
    console.warn('[CometChat REST] Missing config, skipping user creation for:', uid);
    return;
  }

  const baseUrl = `https://${COMETCHAT_APP_ID}.api-${COMETCHAT_REGION}.cometchat.io/v3`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': COMETCHAT_API_KEY,
    'accept': 'application/json',
  };

  // First check if user exists
  try {
    const getRes = await fetch(`${baseUrl}/users/${uid}`, { headers });
    if (getRes.ok) {
      // User already exists
      return;
    }
  } catch {
    // Ignore errors, we'll try to create
  }

  // Create user
  try {
    const body: Record<string, string> = { uid, name };
    if (avatarUrl) body.avatar = avatarUrl;

    const createRes = await fetch(`${baseUrl}/users`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (createRes.ok) {
      console.log(`[CometChat REST] Created user: ${uid}`);
    } else {
      const errData = await createRes.json().catch(() => ({}));
      // ERR_UID_ALREADY_EXISTS is fine — means user was created between our check and create
      if (errData?.error?.code !== 'ERR_UID_ALREADY_EXISTS') {
        console.error(`[CometChat REST] Failed to create user ${uid}:`, errData);
      }
    }
  } catch (error) {
    console.error(`[CometChat REST] Error creating user ${uid}:`, error);
  }
}

/**
 * Creates or retrieves a chat thread for a consultation.
 * Uses upsert to ensure idempotency.
 * Also ensures both participants exist on CometChat's server.
 *
 * @param consultationId The ID of the consultation
 * @param customerId The ID of the customer
 * @param expertId The ID of the expert
 * @param tx Prisma transaction client or instance
 * @returns The chat thread
 */
export async function createConsultationChat(
  consultationId: string,
  customerId: string,
  expertId: string,
  tx: Prisma.TransactionClient | PrismaClient
) {
  // 1. Fetch both users' names from DB for CometChat registration
  const [customer, expert] = await Promise.all([
    (tx as PrismaClient).user.findUnique({
      where: { id: customerId },
      select: { name: true, image: true },
    }),
    (tx as PrismaClient).user.findUnique({
      where: { id: expertId },
      select: { name: true, image: true },
    }),
  ]);

  // 2. Ensure both users exist on CometChat (server-side REST API)
  await Promise.all([
    ensureCometChatUserViaREST(
      customerId,
      customer?.name || 'User',
      customer?.image || undefined
    ),
    ensureCometChatUserViaREST(
      expertId,
      expert?.name || 'Expert',
      expert?.image || undefined
    ),
  ]);

  // 3. Create/get the DB chat thread
  return tx.chatThread.upsert({
    where: { consultationId },
    create: {
      type: 'CONSULTATION',
      consultationId,
      participants: {
        create: [
          { userId: customerId },
          { userId: expertId }
        ]
      }
    },
    update: {} // No update needed if exists
  });
}
