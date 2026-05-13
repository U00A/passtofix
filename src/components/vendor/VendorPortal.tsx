'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { format } from 'date-fns';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  BarChart3,
  CreditCard,
  Settings,
  Eye,
  Paintbrush,
  TrendingUp,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  ExternalLink,
  CheckCircle,
  Calendar,
  RefreshCw,
  Download,
  MousePointerClick,
  ShoppingCart,
  Loader2,
  Store,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn, formatPrice } from '@/lib/utils';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import AddProductDialog from './AddProductDialog';
import { canPerformAction } from '@/lib/subscription-limits';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
interface InventoryItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  stockQuantity: number;
  status: string;
  condition: string;
  categoryId: string;
  category?: { name: string };
  images: { id: string; url: string; alt: string | null }[];
  createdAt: string;
}

interface Payment {
  id: string;
  amount: number;
  dueDate: string;
  status: 'PENDING' | 'PAID' | 'OVERDUE';
}

interface InstallmentPlan {
  id: string;
  marketplaceItem: {
    title: string;
    images: { url: string }[];
  };
  totalAmount: number;
  downPayment: number;
  monthlyPayment: number;
  numberOfMonths: number;
  currentMonth: number;
  status: string;
  buyer: {
    name: string;
    email: string;
  };
  payments: Payment[];
}

interface VendorPortalProps {
  businessProfile: {
    id: string;
    businessName: string;
    slug: string | null;
    description: string | null;
    logo: string | null;
    banner: string | null;
    phone: string | null;
    email: string | null;
    website: string | null;
    verified: boolean;
    workingHours: string | null;
    socialFacebook: string | null;
    socialInstagram: string | null;
  } | null;
  username: string;
  initialInventory: InventoryItem[];
  categories: { id: string; name: string; slug: string }[];
  wilayas: { id: number; name: string }[];
}

// ─────────────────────────────────────────────
// Tab Definitions
// ─────────────────────────────────────────────
const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'installments', label: 'Installments', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
] as const;

type TabId = (typeof TABS)[number]['id'];

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
export default function VendorPortal({
  businessProfile,
  username,
  initialInventory,
  categories,
  wilayas,
}: VendorPortalProps) {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [addProductOpen, setAddProductOpen] = useState(false);

  return (
    <>
      <MobilePageHeader title="Vendor Portal" fallbackHref="/" />
      <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-12 max-w-7xl text-zinc-900 dark:text-zinc-50">
        {/* Header */}
        <div className="mb-6 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Vendor Portal</h1>
              {businessProfile?.verified && (
                <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-0">
                  <CheckCircle className="w-3 h-3 mr-1" /> Verified
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground text-sm">
              Manage your store, products, orders, and business performance.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 shrink-0">
            <Button variant="outline" asChild className="gap-2 text-xs sm:text-sm h-9 sm:h-10">
              <Link href={`/shops/${businessProfile?.slug || username}`} target="_blank">
                <Eye className="w-4 h-4" /> View Shop
                <ExternalLink className="w-3 h-3 opacity-50" />
              </Link>
            </Button>
            <Button variant="outline" asChild className="gap-2 text-xs sm:text-sm h-9 sm:h-10">
              <Link href="/dashboard/business/design">
                <Paintbrush className="w-4 h-4" /> Edit Storefront
              </Link>
            </Button>
            <Button className="gap-2 text-xs sm:text-sm h-9 sm:h-10" onClick={() => setAddProductOpen(true)}>
              <Plus className="w-4 h-4" /> Add Product
            </Button>
          </div>
        </div>

        {/* Mobile Tabs (horizontal scroll) */}
        <div className="md:hidden mb-4 -mx-4 px-4">
          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400'
                )}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid: Sidebar (desktop) + Content */}
        <div className="grid gap-6 lg:gap-12 md:grid-cols-[260px_1fr]">
          {/* Sidebar Nav - Desktop only */}
          <nav className="hidden md:flex flex-col gap-1">
            <div className="flex flex-col gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={cn(
                    'group flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left relative overflow-hidden',
                    activeTab === tab.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-black shadow-lg shadow-zinc-500/10 dark:shadow-black/20 transform scale-[1.02]'
                      : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  )}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <div
                    className={cn(
                      'p-2 rounded-lg transition-colors',
                      activeTab === tab.id
                        ? 'bg-white/10 dark:bg-black/10'
                        : 'bg-transparent group-hover:bg-zinc-200/50 dark:group-hover:bg-white/5'
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                  </div>
                  <span className="font-semibold">{tab.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Content Area */}
          <div className="relative min-h-[400px] md:min-h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm"
              >
                {activeTab === 'overview' && (
                  <OverviewTab
                    onNavigate={setActiveTab}
                    onAddProduct={() => setAddProductOpen(true)}
                    listingCount={initialInventory.length}
                  />
                )}
                {activeTab === 'inventory' && (
                  <InventoryTab
                    initialItems={initialInventory}
                    onAddProduct={() => setAddProductOpen(true)}
                  />
                )}
                {activeTab === 'orders' && <OrdersTab />}
                {activeTab === 'analytics' && <AnalyticsTab />}
                {activeTab === 'installments' && <InstallmentsTab />}
                {activeTab === 'settings' && (
                  <SettingsTab
                    profile={businessProfile}
                    username={username}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Add Product Dialog */}
      <AddProductDialog
        open={addProductOpen}
        onOpenChange={setAddProductOpen}
        categories={categories}
        wilayas={wilayas}
      />
    </>
  );
}

// ═══════════════════════════════════════════════
// TAB: Overview
// ═══════════════════════════════════════════════
function OverviewTab({
  onNavigate,
  onAddProduct,
  listingCount = 0,
}: {
  onNavigate: (tab: TabId) => void;
  onAddProduct: () => void;
  listingCount?: number;
}) {
  const { data: session } = useSession();
  const tier = session?.user?.subscriptionTier || 'FREE';
  // Mock stats for now
  const stats = [
    { label: 'Total Revenue', value: '450,000 DA', change: '+12.5%', trend: 'up' as const, icon: TrendingUp },
    { label: 'Pending Orders', value: '5', change: '+2', trend: 'up' as const, icon: ShoppingBag },
    { label: 'Active Products', value: '42', change: '+3', trend: 'up' as const, icon: Package },
    { label: 'Store Visits', value: '1,204', change: '+18%', trend: 'up' as const, icon: Eye },
  ];

  const quickActions = [
    { label: 'Add Product', description: 'List a new item in your store', icon: Plus, action: onAddProduct },
    { label: 'View Orders', description: 'Process and manage orders', icon: ShoppingBag, action: () => onNavigate('orders') },
    { label: 'View Analytics', description: 'Track store performance', icon: BarChart3, action: () => onNavigate('analytics') },
    { label: 'Store Settings', description: 'Update business info', icon: Settings, action: () => onNavigate('settings') },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold mb-1">Overview</h2>
        <p className="text-sm text-muted-foreground">
          A summary of your business performance and quick actions.
        </p>
      </div>

      {/* Listing Limit Banner (FREE tier only) */}
      {tier === 'FREE' && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10 p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Free Plan — {listingCount}/3 Listings Used</p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">Upgrade to Pro for unlimited listings and zero selling fees.</p>
            </div>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-colors shrink-0">
              Upgrade to Pro
            </Link>
          </div>
          <div className="mt-3 h-2 bg-amber-200 dark:bg-amber-900/30 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${Math.min((listingCount / 3) * 100, 100)}%` }} />
          </div>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative overflow-hidden rounded-2xl border border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-white/5 p-5 transition-all hover:shadow-md hover:border-zinc-200 dark:hover:border-white/10"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg bg-zinc-100 dark:bg-white/10">
                <stat.icon className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />
              </div>
              <span className={cn(
                'text-xs font-semibold px-2 py-0.5 rounded-full',
                stat.trend === 'up' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-red-100 text-red-700'
              )}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={action.action}
              className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 dark:border-white/5 bg-zinc-50/30 dark:bg-white/[0.02] hover:bg-zinc-100 dark:hover:bg-white/5 transition-all text-left group"
            >
              <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-white/10 group-hover:scale-110 transition-transform">
                <action.icon className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
              </div>
              <div>
                <p className="font-semibold text-sm">{action.label}</p>
                <p className="text-xs text-muted-foreground">{action.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// TAB: Inventory
// ═══════════════════════════════════════════════
function InventoryTab({
  initialItems,
  onAddProduct,
}: {
  initialItems: InventoryItem[];
  onAddProduct: () => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: session } = useSession();
  const tier = session?.user?.subscriptionTier || 'FREE';
  const limitCheck = canPerformAction(tier, 'create_listing', initialItems.length);

  const filteredItems = initialItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Listing limit warning */}
      {!limitCheck.allowed && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10 p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Listing Limit Reached</p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">{limitCheck.reason}</p>
            </div>
            <Link href="/pricing" className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg transition-colors shrink-0">
              Upgrade to {limitCheck.upgradeTarget}
            </Link>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold mb-1">Inventory Manager</h2>
          <p className="text-sm text-muted-foreground">
            Manage your products, stock, and pricing.
          </p>
        </div>
        <Button
          onClick={limitCheck.allowed ? onAddProduct : undefined}
          disabled={!limitCheck.allowed}
          className={cn('gap-2 w-full sm:w-auto', !limitCheck.allowed && 'opacity-50 cursor-not-allowed')}
        >
          <Plus className="w-4 h-4" /> Add Product
          {!limitCheck.allowed && <span className="text-[10px] ml-1">(Limit)</span>}
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3 sm:p-4 rounded-xl border border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-white/[0.02]">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-9 bg-white dark:bg-black/20 border-zinc-200 dark:border-white/10 rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="w-4 h-4" /> Filter
        </Button>
      </div>

      {/* Product Table */}
      <div className="rounded-xl border border-zinc-100 dark:border-white/5 overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-zinc-50 dark:bg-white/5 text-muted-foreground font-medium text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3 hidden md:table-cell">Stock</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3 hidden sm:table-cell">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="p-4 rounded-full bg-zinc-100 dark:bg-white/5">
                      <Package className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground font-medium">
                      {searchQuery ? 'No matching products found' : 'No products yet'}
                    </p>
                    {!searchQuery && (
                      <Button size="sm" onClick={onAddProduct} className="gap-2 mt-2">
                        <Plus className="w-4 h-4" /> Add Your First Product
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-zinc-100 dark:bg-white/5 flex-shrink-0">
                        {item.images[0] ? (
                          <Image
                            src={item.images[0].url}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <span className="font-medium truncate max-w-[200px]">
                        {item.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell font-mono text-sm">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 font-mono text-sm font-semibold">
                    {item.price.toLocaleString()} DA
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span
                      className={cn(
                        'px-2.5 py-1 rounded-full text-xs font-bold',
                        item.status === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                          : item.status === 'DRAFT'
                          ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                          : 'bg-zinc-100 text-zinc-500 dark:bg-white/10 dark:text-zinc-400'
                      )}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// TAB: Orders
// ═══════════════════════════════════════════════
function OrdersTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Orders</h2>
        <p className="text-sm text-muted-foreground">
          Manage customer orders and tracking.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="p-6 rounded-full bg-zinc-100 dark:bg-white/5 mb-6">
          <ShoppingBag className="w-12 h-12 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-bold mb-2">No orders yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          When customers purchase from your store, their orders will appear here.
          Make sure your storefront is published and you have products listed.
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// TAB: Analytics
// ═══════════════════════════════════════════════
function AnalyticsTab() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [loading, setLoading] = useState(false);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  // Mock analytics data - moved to useMemo to avoid impurities during render
  const analytics = React.useMemo(() => ({
    views: { total: 12543, unique: 8234, change: 12.5 },
    clicks: { total: 3421, ctr: 27.3, change: 8.2 },
    conversions: { total: 234, rate: 6.8, change: -2.1 },
    revenue: { total: 45000, average: 192.3, change: 15.3 },
    topBlocks: [
      { type: 'hero-banner', views: 12543, clicks: 2341, ctr: 18.7 },
      { type: 'product-grid', views: 9876, clicks: 1876, ctr: 19.0 },
      { type: 'cta', views: 7654, clicks: 987, ctr: 12.9 },
      { type: 'testimonials', views: 5432, clicks: 432, ctr: 8.0 },
      { type: 'feature-cards', views: 4321, clicks: 321, ctr: 7.4 },
    ],
    traffic: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      views: Math.floor(Math.random() * 500) + 200,
      clicks: Math.floor(Math.random() * 150) + 50,
    })),
  }), []);

  const metrics = [
    { label: 'Total Views', value: analytics.views.total.toLocaleString(), change: analytics.views.change, icon: Eye },
    { label: 'Click Rate', value: `${analytics.clicks.ctr}%`, change: analytics.clicks.change, icon: MousePointerClick },
    { label: 'Conversions', value: analytics.conversions.total.toLocaleString(), change: analytics.conversions.change, icon: ShoppingCart },
    { label: 'Revenue', value: `${analytics.revenue.total.toLocaleString()} DZD`, change: analytics.revenue.change, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold mb-1">Analytics</h2>
          <p className="text-sm text-muted-foreground">
            Track your storefront performance and customer behavior.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 text-xs h-8 sm:h-9" onClick={handleRefresh}>
            <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} /> Refresh
          </Button>
          <Button variant="outline" size="sm" className="gap-2 text-xs h-8 sm:h-9">
            <Download className="h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      {/* Time Range */}
      <div className="flex gap-2 flex-wrap">
        {(['7d', '30d', '90d'] as const).map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={cn(
              'px-3 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-all',
              timeRange === range
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                : 'bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-white/10'
            )}
          >
            {range === '7d' ? '7 days' : range === '30d' ? '30 days' : '90 days'}
          </button>
        ))}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-white/[0.02] p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">{metric.label}</span>
              <metric.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold">{metric.value}</p>
            <p className={cn(
              'text-xs mt-1',
              metric.change > 0 ? 'text-emerald-600' : 'text-red-600'
            )}>
              {metric.change > 0 && '+'}{metric.change}% from last period
            </p>
          </div>
        ))}
      </div>

      {/* Traffic Chart (Simple bars) */}
      <div className="rounded-xl border border-zinc-100 dark:border-white/5 p-4 sm:p-6">
        <h3 className="font-semibold mb-1">Traffic Overview</h3>
        <p className="text-xs text-muted-foreground mb-4 sm:mb-6">Daily views for the selected period</p>
        <div className="h-[160px] sm:h-[200px] flex items-end gap-0.5 sm:gap-1 overflow-x-auto">
          {analytics.traffic.map((day, index) => {
            const maxViews = Math.max(...analytics.traffic.map((d) => d.views));
            const height = (day.views / maxViews) * 100;
            return (
              <div key={index} className="flex-1 group relative" style={{ height: '100%' }}>
                <div
                  className="bg-zinc-200 dark:bg-white/10 hover:bg-zinc-300 dark:hover:bg-white/20 transition-colors rounded-t"
                  style={{ height: `${height}%`, marginTop: `${100 - height}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-zinc-900 dark:bg-white text-white dark:text-black text-[10px] rounded shadow-lg whitespace-nowrap z-10 pointer-events-none">
                    {day.date}<br />
                    Views: {day.views}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Blocks */}
      <div className="rounded-xl border border-zinc-100 dark:border-white/5 p-6">
        <h3 className="font-semibold mb-1">Top Performing Blocks</h3>
        <p className="text-xs text-muted-foreground mb-6">Blocks with the highest engagement</p>
        <div className="space-y-4">
          {analytics.topBlocks.map((block, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-700 dark:text-zinc-300 font-semibold text-sm">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium capitalize text-sm">
                    {block.type.replace('-', ' ')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {block.views.toLocaleString()} views
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">{block.ctr}%</p>
                <p className="text-xs text-muted-foreground">CTR</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// TAB: Installments
// ═══════════════════════════════════════════════
function InstallmentsTab() {
  const { data: plans, isLoading, refetch } = useQuery({
    queryKey: ['vendor-installments'],
    queryFn: async () => {
      const res = await fetch('/api/installments');
      if (!res.ok) throw new Error('Failed to fetch installments');
      return res.json();
    },
  });

  const handleApprove = async (id: string) => {
    try {
      const res = await fetch(`/api/installments/${id}/approve`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to approve');
      toast.success('Plan approved');
      refetch();
    } catch {
      toast.error('Approval failed');
    }
  };

  const handlePay = async (id: string) => {
    try {
      const res = await fetch(`/api/installments/${id}/pay`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to pay');
      toast.success('Payment recorded');
      refetch();
    } catch {
      toast.error('Payment failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-1">Payment Facilities</h2>
        <p className="text-sm text-muted-foreground">
          Manage installment plans and payment schedules.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : !plans || plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="p-6 rounded-full bg-zinc-100 dark:bg-white/5 mb-6">
            <CreditCard className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-bold mb-2">No installment plans</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            When customers request payment plans for your products, they will appear here for your review.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {plans.map((plan: InstallmentPlan) => {
            const nextPayment = plan.payments?.find((p: Payment) => p.status === 'PENDING');
            const progress = (plan.currentMonth / plan.numberOfMonths) * 100;

            return (
              <div
                key={plan.id}
                className="rounded-xl border border-zinc-100 dark:border-white/5 overflow-hidden"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Item Image */}
                  <div className="w-full md:w-48 h-32 md:h-auto relative bg-zinc-100 dark:bg-white/5">
                    {plan.marketplaceItem?.images?.[0] ? (
                      <Image
                        src={plan.marketplaceItem.images[0].url}
                        alt={plan.marketplaceItem.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Package className="w-8 h-8 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold mb-1">
                          {plan.marketplaceItem?.title || 'Unknown Item'}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Total: {formatPrice(plan.totalAmount)} • {plan.numberOfMonths} Months
                        </p>
                      </div>
                      <Badge
                        variant={
                          plan.status === 'ACTIVE' ? 'default' :
                          plan.status === 'COMPLETED' ? 'secondary' : 'outline'
                        }
                      >
                        {plan.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          Monthly Payment
                        </span>
                        <div className="font-semibold">{formatPrice(plan.monthlyPayment)}</div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          Progress
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="h-2 flex-1 bg-zinc-100 dark:bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-zinc-900 dark:bg-white rounded-full" style={{ width: `${progress}%` }} />
                          </div>
                          <span className="text-xs font-medium">{plan.currentMonth}/{plan.numberOfMonths}</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          Next Due
                        </span>
                        <div className="font-semibold text-sm flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5" />
                          {nextPayment ? format(new Date(nextPayment.dueDate), 'MMM d, yyyy') : 'Completed'}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100 dark:border-white/5">
                      {plan.status === 'PENDING' && (
                        <Button
                          onClick={() => handleApprove(plan.id)}
                          variant="outline"
                          size="sm"
                          className="border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-600"
                        >
                          <CheckCircle className="mr-2 h-4 w-4" /> Approve
                        </Button>
                      )}
                      {plan.status === 'ACTIVE' && nextPayment && (
                        <Button size="sm" onClick={() => handlePay(plan.id)}>
                          Pay Installment
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════
// TAB: Settings
// ═══════════════════════════════════════════════
function SettingsTab({
  profile,
  username,
}: {
  profile: VendorPortalProps['businessProfile'];
  username: string;
}) {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    businessName: profile?.businessName || '',
    username: username || '',
    description: profile?.description || '',
    phone: profile?.phone || '',
    email: profile?.email || '',
    website: profile?.website || '',
    socialFacebook: profile?.socialFacebook || '',
    socialInstagram: profile?.socialInstagram || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });

      const res = await fetch('/api/vendor/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success('Business profile updated!');
      } else {
        toast.error('Failed to update profile');
      }
    } catch {
      toast.error('Something went wrong');
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass =
    'flex h-11 w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all';

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div>
        <h2 className="text-xl font-bold mb-1">Business Settings</h2>
        <p className="text-sm text-muted-foreground">
          Update your business information and contact details.
        </p>
      </div>

      {/* Business Logo / Banner */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 p-4 sm:p-6 bg-zinc-50 dark:bg-white/5 rounded-2xl border border-zinc-100 dark:border-white/5">
        <div className="w-20 h-20 rounded-2xl bg-zinc-200 dark:bg-white/10 flex items-center justify-center overflow-hidden ring-4 ring-white dark:ring-zinc-800 shadow-lg shrink-0">
          {profile?.logo ? (
            <Image src={profile.logo} alt="Logo" width={80} height={80} className="object-cover w-full h-full" />
          ) : (
            <Store className="w-8 h-8 text-muted-foreground" />
          )}
        </div>
        <div>
          <h3 className="font-semibold">{profile?.businessName || 'Your Business'}</h3>
          <p className="text-xs text-muted-foreground mt-1 mb-3">
            Upload a logo and banner. Recommended: Square PNG, 512×512px.
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" className="h-8 text-xs">
              Change Logo
            </Button>
            <Button type="button" variant="outline" size="sm" className="h-8 text-xs">
              Change Banner
            </Button>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Business Name
          </label>
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleChange}
            className={inputClass}
            placeholder="Your Business Name"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Username / Shop URL
          </label>
          <div className="relative">
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className={cn(inputClass, "pl-[85px]")}
              placeholder="my-shop"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium border-r pr-2">
              /shops/
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground">
            This will be your public shop link: passtofix.com/shops/{profile?.slug || formData.username || 'username'}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Contact Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="business@example.com"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+213..."
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Website
          </label>
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
            className={inputClass}
            placeholder="https://..."
          />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          Business Description
        </label>
        <textarea
          name="description"
          rows={4}
          value={formData.description}
          onChange={handleChange}
          className="flex min-h-[120px] w-full rounded-xl border border-input bg-zinc-50 dark:bg-black/20 px-4 py-3 text-sm text-zinc-900 dark:text-white ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none transition-all"
          placeholder="Describe your business, services, and specialties..."
        />
      </div>

      {/* Social Links */}
      <div className="rounded-xl border border-zinc-100 dark:border-white/5 p-6 bg-zinc-50/50 dark:bg-white/[0.02]">
        <h3 className="font-semibold mb-4 text-zinc-900 dark:text-white">Social Links</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm text-zinc-600 dark:text-zinc-400">Facebook</label>
            <input
              type="url"
              name="socialFacebook"
              value={formData.socialFacebook}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://facebook.com/..."
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-zinc-600 dark:text-zinc-400">Instagram</label>
            <input
              type="url"
              name="socialInstagram"
              value={formData.socialInstagram}
              onChange={handleChange}
              className={inputClass}
              placeholder="https://instagram.com/..."
            />
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end pt-6 border-t border-zinc-100 dark:border-white/5">
        <Button type="submit" disabled={isSaving} className="min-w-[140px] rounded-lg h-11 text-sm font-semibold">
          {isSaving ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </Button>
      </div>
    </form>
  );
}
