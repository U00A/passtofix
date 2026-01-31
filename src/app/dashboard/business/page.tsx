'use client';

import { useState } from 'react';
import Link from 'next/link';
import MagicBento, { BentoCardProps } from '@/components/ui/MagicBento';
import { Store, CalendarDays, ShoppingBag, TrendingUp, Package, Users, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BusinessDashboardPage() {
  // Mock Data for MVP
  const stats = {
    revenue: 450000, // DA
    bookings: {
       pending: 5,
       upcoming: 12
    },
    activeListings: 42,
    storeVisits: 1204
  };

  const dashboardCards: BentoCardProps[] = [
    {
      title: 'Total Revenue',
      description: 'Earnings from services and sales this month.',
      label: 'Finance',
      value: `${stats.revenue.toLocaleString()} DA`,
      icon: <TrendingUp className="w-6 h-6 text-white" />
    },
    {
      title: 'Pending Orders',
      description: `${stats.bookings.pending} orders need processing.`,
      label: 'Orders',
      value: stats.bookings.pending,
      icon: <ShoppingBag className="w-6 h-6 text-white" />
    },
    {
      title: 'Active Inventory',
      description: 'Products currently listed in your storefront.',
      label: 'Marketplace',
      value: stats.activeListings,
      icon: <Package className="w-6 h-6 text-white" />
    },
    {
      title: 'Store Visits',
      description: 'Unique visitors to your business profile.',
      label: 'Analytics',
      value: stats.storeVisits,
      icon: <Eye className="w-6 h-6 text-white" />
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
            Business Dashboard
            </h1>
            <p className="text-neutral-500">Manage your store, services, and commercial performance.</p>
        </div>
        <div className="flex gap-3">
             <Button asChild variant="outline">
                <Link href="/dashboard/business/design">
                  Edit Storefront
                </Link>
             </Button>
             <Button asChild>
                <Link href="/dashboard/business/inventory">
                  + Add Product
                </Link>
             </Button>
        </div>
      </div>

      {/* Magic Bento Stats */}
      <div className="w-full">
        <MagicBento 
          cards={dashboardCards}
          enableStars={true}
          enableSpotlight={true}
          spotlightRadius={400} 
          glowColor="100, 100, 100"
        />
      </div>

      {/* Quick Actions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
         <Link href="/dashboard/business/orders">
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 hover:border-neutral-700 transition-all group cursor-pointer duration-500 hover:shadow-2xl hover:shadow-white/5 h-full">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-mono tracking-tight">Manage Orders</h3>
                <p className="text-neutral-500 text-sm font-light">View and process new marketplace orders.</p>
            </div>
         </Link>

         <Link href="/dashboard/business/design">
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 hover:border-neutral-700 transition-all group cursor-pointer duration-500 hover:shadow-2xl hover:shadow-white/5 h-full">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Store className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-mono tracking-tight">Store Design</h3>
                <p className="text-neutral-500 text-sm font-light">Customize your storefront appearance and layout.</p>
            </div>
         </Link>
         
         <Link href="/dashboard/business/inventory">
            <div className="bg-neutral-950 border border-neutral-900 rounded-3xl p-8 hover:border-neutral-700 transition-all group cursor-pointer duration-500 hover:shadow-2xl hover:shadow-white/5 h-full">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Package className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-mono tracking-tight">Inventory</h3>
                <p className="text-neutral-500 text-sm font-light">Manage your products, descriptions, and stocks.</p>
            </div>
          </Link>
      </div>
    </div>
  );
}
