'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Clock, ShoppingBag, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// Mock Type - replace with Prisma type later
interface BusinessProfile {
  name: string;
  logo: string;
  banner: string;
  verified: boolean;
  address: string;
  status: 'OPEN' | 'CLOSED';
}

export default function ShopHeader({ business }: { business: BusinessProfile }) {
  return (
    <div className="relative w-full bg-zinc-900 border-b border-white/10">
      {/* Banner */}
      <div className="h-48 md:h-64 relative w-full overflow-hidden">
        <Image
          src={business.banner}
          alt="Shop Banner"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
      </div>

      {/* Info Bar */}
      <div className="container mx-auto px-4 relative -mt-16 pb-6 flex flex-col md:flex-row items-end md:items-center gap-6">
        {/* Logo */}
        <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-4 border-zinc-900 shadow-xl bg-black">
           <Image
             src={business.logo}
             alt={business.name}
             fill
             className="object-cover"
           />
        </div>

        {/* Text Details */}
        <div className="flex-1 text-white pb-2">
            <div className="flex items-center gap-2 mb-1">
               <h1 className="text-3xl font-bold tracking-tight">{business.name}</h1>
               {business.verified && <CheckCircle2 className="text-blue-500 w-6 h-6" />}
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
               <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> {business.address}
               </span>
               <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> 
                  <span className={business.status === 'OPEN' ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                    {business.status}
                  </span>
               </span>
            </div>
        </div>

        {/* Action */}
        <div className="mb-2">
           <Link href="/" className="text-xs text-zinc-500 hover:text-white transition-colors flex items-center gap-1">
              ← Back to SGMHA
           </Link>
        </div>
      </div>
    </div>
  );
}
