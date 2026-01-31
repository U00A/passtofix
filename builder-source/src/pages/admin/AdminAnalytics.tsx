import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  TrendingUp, 
  ShoppingCart, 
  Users,
  Package,
  DollarSign,
  ArrowUpRight,
} from 'lucide-react';
import { useStorefrontContext } from '@/contexts/StorefrontContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { StatsCard } from '@/components/analytics/StatsCard';
import { RevenueChart } from '@/components/analytics/RevenueChart';
import { OrderStatusChart } from '@/components/analytics/OrderStatusChart';
import { TopProductsTable } from '@/components/analytics/TopProductsTable';
import { format } from 'date-fns';
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge';
import type { OrderStatus } from '@/hooks/useOrders';

const AdminAnalytics = () => {
  const { storefront } = useStorefrontContext();
  const { data: analytics, isLoading } = useAnalytics(storefront?.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Track your store's performance</p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={`${(analytics?.revenue.total || 0).toLocaleString()}`}
          suffix="DZD"
          change={analytics?.revenue.growth}
          icon={TrendingUp}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-500/10"
          loading={isLoading}
        />
        <StatsCard
          title="Total Orders"
          value={analytics?.orders.total || 0}
          icon={ShoppingCart}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-500/10"
          loading={isLoading}
        />
        <StatsCard
          title="Total Customers"
          value={analytics?.customers.total || 0}
          icon={Users}
          iconColor="text-purple-600"
          iconBgColor="bg-purple-500/10"
          loading={isLoading}
        />
        <StatsCard
          title="Avg. Order Value"
          value={`${Math.round(analytics?.orders.averageValue || 0).toLocaleString()}`}
          suffix="DZD"
          icon={DollarSign}
          iconColor="text-orange-600"
          iconBgColor="bg-orange-500/10"
          loading={isLoading}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart 
            data={analytics?.revenueByDay || []} 
            loading={isLoading}
          />
        </div>
        <OrderStatusChart 
          data={analytics?.orders.byStatus || {}} 
          loading={isLoading}
        />
      </div>

      {/* Second Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TopProductsTable 
          products={analytics?.topProducts || []} 
          loading={isLoading}
        />

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from your store</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-12 bg-muted animate-pulse rounded" />
                ))}
              </div>
            ) : !analytics?.recentOrders.length ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mb-2" />
                <p>No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {analytics.recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20">
                        <Package className="h-5 w-5 text-violet-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{order.order_number}</p>
                        <p className="text-xs text-muted-foreground">{order.customer_name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">{order.total.toLocaleString()} DZD</p>
                      <OrderStatusBadge status={order.status as OrderStatus} className="text-xs" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Month's Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(analytics?.revenue.thisMonth || 0).toLocaleString()} DZD
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              vs {(analytics?.revenue.lastMonth || 0).toLocaleString()} DZD last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">New Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics?.customers.newThisMonth || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Joined this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics?.products.published || 0} / {analytics?.products.total || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Published products • {analytics?.products.outOfStock || 0} out of stock
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminAnalytics;
