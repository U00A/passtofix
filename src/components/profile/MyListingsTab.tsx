"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { Loader2, PackageSearch, AlertCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CategoryBadge from "@/components/ui/CategoryBadge";
import SellerControls from "@/components/marketplace/SellerControls";

interface MarketplaceItem {
  id: string;
  title: string;
  slug: string;
  price: number;
  condition: string;
  status: "ACTIVE" | "RESERVED" | "SOLD" | "EXPIRED";
  categoryId: string;
  category: {
    id: string;
    name: string;
    icon: string;
  };
  wilayaId: number;
  wilaya: {
    id: number;
    name: string;
  };
  createdAt: string;
  images: { url: string }[];
}

export default function MyListingsTab() {
  const { data: session } = useSession();
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchListings = useCallback(async () => {
    if (!session?.user?.id) return;
    try {
      const res = await fetch(`/api/marketplace?sellerId=${session.user.id}`);
      if (!res.ok) throw new Error("Failed to fetch listings");
      const data = await res.json();
      setItems(data.items);
    } catch (err) {
      setError("Unable to load your listings.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const statusColors = {
    ACTIVE: "bg-green-100 text-green-800",
    RESERVED: "bg-yellow-100 text-yellow-800",
    SOLD: "bg-red-100 text-red-800",
    EXPIRED: "bg-gray-100 text-gray-800",
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
        <AlertCircle className="w-5 h-5" />
        {error}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
        <div className="mx-auto h-12 w-12 text-gray-400 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
            <PackageSearch className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">No active listings</h3>
        <p className="mt-1 text-sm text-gray-500 mb-4">You haven&apos;t listed any items for sale yet.</p>
        <Link 
            href="/marketplace/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
            Create Listing
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white">My Listings</h2>
        <Link 
            href="/marketplace/new"
            className="text-sm text-primary hover:underline font-medium"
        >
            + New Listing
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col sm:flex-row">
            {/* Image Thumbnail */}
            <div className="sm:w-48 h-48 sm:h-auto relative bg-gray-100 dark:bg-gray-900 shrink-0">
               {item.images[0] ? (
                 <Image src={item.images[0].url} alt={item.title} fill className="object-cover" />
               ) : (
                 <div className="flex items-center justify-center h-full text-gray-400">
                   <PackageSearch className="w-8 h-8" />
                 </div>
               )}
               <div className="absolute top-2 left-2 z-10">
                 <span className={`px-2 py-1 rounded-md text-xs font-bold ${statusColors[item.status]}`}>
                    {item.status}
                 </span>
               </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start">
                 <div>
                    <div className="flex items-center gap-2 mb-2">
                        <CategoryBadge name={item.category.name} icon={item.category.icon} size="sm" />
                        <span className="text-sm text-gray-500">• {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
                    </div>
                    <Link href={`/marketplace/${item.id}`} className="block group">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                            {item.title}
                        </h3>
                    </Link>
                    <p className="text-xl font-bold text-primary mt-1">
                        {item.price.toLocaleString("fr-DZ")} DZD
                    </p>
                 </div>
              </div>

              <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-gray-100 dark:border-gray-700">
                  <div className="text-sm text-gray-500">
                     {/* Stats could go here: Views: 124 • Likes: 5 */}
                  </div>
                  
                  {/* Reuse Existing Status Control Component */}
                  <div className="w-full sm:w-auto">
                     <SellerControls 
                        itemId={item.id} 
                        currentStatus={item.status} 
                        onStatusUpdate={(newStatus: string) => {
                             // Optimistic update
                             // eslint-disable-next-line @typescript-eslint/no-explicit-any
                             setItems(prev => prev.map(i => i.id === item.id ? { ...i, status: newStatus as any } : i));
                        }}
                     />
                  </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
