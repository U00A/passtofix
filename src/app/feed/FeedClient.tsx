'use client';

import Header from '@/components/layout/Header';
import { FeedItem } from '@/components/feed/FeedItem';
import { FeedItemType } from '@/lib/feed-algorithm';

export default function FeedClient({ initialItems }: { initialItems: FeedItemType[] }) {
  return (
    <div className="min-h-screen relative bg-black text-foreground">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-neutral-950">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black opacity-80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl text-white font-bold mb-6">Your Smart Feed</h1>
            
            {/* Feed Tabs */}
            <div className="flex gap-4 mb-8 border-b border-white/10">
                <button className="px-4 py-2 text-white font-medium border-b-2 border-primary">For You</button>
                <button className="px-4 py-2 text-white/50 hover:text-white font-medium transition-colors">Following</button>
                <button className="px-4 py-2 text-white/50 hover:text-white font-medium transition-colors">Near Me</button>
            </div>

            <div className="text-white/70 max-w-2xl mx-auto">
                {initialItems.length > 0 ? (
                    initialItems.map((item, index) => (
                        <FeedItem key={index} item={item} index={index} />
                    ))
                ) : (
                    <div className="text-center py-20">
                        <p>No content found matching your interests yet.</p>
                        <p className="text-sm opacity-50">Try updating your profile or checking back later.</p>
                    </div>
                )}
            </div>
        </main>
      </div>
    </div>
  );
}
