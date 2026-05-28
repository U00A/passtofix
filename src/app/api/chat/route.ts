import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

const MOCK_THREADS = [
  {
    id: '1',
    participant: { name: 'Alice Cooper', username: 'alice_c', image: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
    lastMessage: { content: 'Hey, is the bicycle still available?', createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
    unreadCount: 2,
    updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: '2',
    participant: { name: 'Bob Smith', username: 'bob_smith', image: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    lastMessage: { content: 'I can do $50 for it. Let me know!', createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString() },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: '3',
    participant: { name: 'Charlie Brown', username: 'charlie_b', image: 'https://i.pravatar.cc/150?u=a04258a2462d826712d' },
    lastMessage: { content: 'Thanks! Picked it up just now.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Since Conversation model might not exist, fallback to MOCK_THREADS
    return NextResponse.json(MOCK_THREADS);
  } catch (error) {
    console.error('Error fetching chat threads:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
