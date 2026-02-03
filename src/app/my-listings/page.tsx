'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import MobilePageHeader from '@/components/layout/MobilePageHeader';


interface Listing {
  id: string;
  title: string;
  price: number;
  status: string;
  createdAt: string;
  viewCount: number;
  images: { url: string }[];
}

export default function MyListingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    async function fetchListings() {
      if (!session?.user?.id) return;
      
      try {
        const res = await fetch(`/api/marketplace?sellerId=${session.user.id}`);
        if (res.ok) {
          const data = await res.json();
          setListings(data.items || []);
        }
      } catch (error) {
        console.error('Failed to fetch listings:', error);
      } finally {
        setIsLoading(false);
      }
    }
    
    if (session?.user?.id) {
      fetchListings();
    }
  }, [session?.user?.id]);

  if (status === 'loading' || isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-[1000px]">
        <div className="text-center py-16 text-muted-foreground">Loading your listings...</div>
      </div>
    );
  }

  return (
    <>
      <MobilePageHeader title="My Listings" fallbackHref="/marketplace" />
      <div className="container mx-auto px-4 py-8 max-w-[1000px]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">My Listings</h1>
          <p className="text-muted-foreground m-0">Manage your marketplace items</p>
        </div>
        <Link href="/marketplace/new" className="btn btn-primary inline-flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New Listing
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16 px-8 bg-card border border-border rounded-xl">
          <div className="inline-flex items-center justify-center w-[120px] h-[120px] bg-primary/10 rounded-full text-primary mb-6">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="9"/>
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2">No listings yet</h2>
          <p className="text-muted-foreground mb-6 max-w-[400px] mx-auto">
            Start selling your electronics parts and equipment on SGMHA marketplace.
          </p>
          <Link href="/marketplace/new" className="btn btn-primary inline-flex">
            Create Your First Listing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {listings.map((listing) => (
            <div key={listing.id} className="bg-card border border-border rounded-lg overflow-hidden transition-all hover:border-primary/50 hover:shadow-md">
              <div className="relative aspect-[4/3] bg-muted">
                {listing.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={listing.images[0].url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                  </div>
                )}
                <span className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold uppercase rounded leading-none ${
                  listing.status === 'ACTIVE' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                  listing.status === 'SOLD' ? 'bg-primary/10 text-primary' :
                  'bg-muted text-secondary-foreground'
                }`}>
                  {listing.status}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold mb-2 text-foreground overflow-hidden text-ellipsis whitespace-nowrap">{listing.title}</h3>
                <p className="text-lg font-bold text-primary mb-2">{listing.price.toLocaleString()} DA</p>
                <div className="flex gap-2 text-xs text-muted-foreground">
                  <span>{listing.viewCount} views</span>
                  <span>•</span>
                  <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-2 p-4 pt-0">
                <Link href={`/marketplace/${listing.id}`} className="btn btn-secondary text-sm flex-1 h-9 px-3">
                  View
                </Link>
                <Link href={`/marketplace/${listing.id}/edit`} className="btn btn-secondary text-sm flex-1 h-9 px-3">
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
