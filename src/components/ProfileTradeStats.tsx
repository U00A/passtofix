'use client';

import { ShoppingBag, ShoppingCart, Star, TrendingUp } from 'lucide-react';

interface ProfileTradeStatsProps {
  completedPurchases: number;
  completedSales: number;
  averageRating: number;
  totalRatings: number;
}

export function ProfileTradeStats({
  completedPurchases,
  completedSales,
  averageRating,
  totalRatings
}: ProfileTradeStatsProps) {
  const totalTrades = completedPurchases + completedSales;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        icon={TrendingUp}
        label="Total Trades"
        value={totalTrades}
        color="blue"
      />
      <StatCard
        icon={ShoppingCart}
        label="Purchases"
        value={completedPurchases}
        color="green"
      />
      <StatCard
        icon={ShoppingBag}
        label="Sales"
        value={completedSales}
        color="purple"
      />
      <StatCard
        icon={Star}
        label="Rating"
        value={totalRatings > 0 ? averageRating.toFixed(1) : '—'}
        subtitle={totalRatings > 0 ? `${totalRatings} ${totalRatings === 1 ? 'review' : 'reviews'}` : 'No ratings'}
        color="yellow"
      />
    </div>
  );
}

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number | string;
  subtitle?: string;
  color: 'blue' | 'green' | 'purple' | 'yellow';
}

function StatCard({ icon: Icon, label, value, subtitle, color }: StatCardProps) {
const colorClasses = {
    blue: 'bg-card text-foreground border-border',
    green: 'bg-card text-foreground border-border',
    purple: 'bg-card text-foreground border-border',
    yellow: 'bg-card text-foreground border-border',
  };

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[color]}`}>
      <Icon className="w-5 h-5 mb-2 text-primary" />
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      {subtitle && <div className="text-xs opacity-75 mt-0.5 text-muted-foreground">{subtitle}</div>}
    </div>
  );
}
