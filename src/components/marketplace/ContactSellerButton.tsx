'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ensureCometChatUser } from '@/lib/cometchat-service';

interface ContactSellerButtonProps {
  sellerId: string;
  sellerName: string;
  listingId: string;
  listingTitle: string;
  className?: string;
}

export default function ContactSellerButton({
  sellerId,
  sellerName,
  listingId,
  listingTitle,
  className = ''
}: ContactSellerButtonProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleContact = async () => {
    if (!session) {
      router.push(`/login?callbackUrl=/marketplace/${listingId}`);
      return;
    }

    if (session.user.id === sellerId) {
      alert("You cannot chat with yourself!");
      return;
    }

    setIsLoading(true);

    try {
      // 1. Ensure seller exists on CometChat to prevent 404 Thread Not Found errors
      const appId = process.env.NEXT_PUBLIC_COMETCHAT_APP_ID;
      const region = process.env.NEXT_PUBLIC_COMETCHAT_REGION;
      const authKey = process.env.NEXT_PUBLIC_COMETCHAT_AUTH_KEY;
      
      if (appId && region && authKey) {
        await ensureCometChatUser(sellerId, sellerName, appId, region, authKey);
      }

      // 2. Create the thread in our backend
      const res = await fetch('/api/chat/threads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'MARKETPLACE',
          participantId: sellerId,
          listingId: listingId
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect to the 1-on-1 chat using the seller's UID
        router.push(`/chat/${sellerId}`);
      } else {
        alert(data.error || 'Failed to start chat');
      }
    } catch (error) {
      console.error('Error starting chat:', error);
      alert('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleContact}
      disabled={isLoading}
      className={`btn btn-primary w-full flex items-center justify-center gap-2 ${className}`}
    >
      {isLoading ? (
        <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )}
      Contact Seller
    </button>
  );
}
