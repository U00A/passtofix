import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStorefrontContext } from '@/contexts/StorefrontContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { GlowButton } from '@/components/ui/glow-button';
import { Button } from '@/components/ui/button';
import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  Eye,
  Palette,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  BarChart3,
  Settings,
  ExternalLink,
} from 'lucide-react';
import { useAnalytics } from '@/hooks/useAnalytics';
import { OrderStatusBadge } from '@/components/orders/OrderStatusBadge';
import type { OrderStatus } from '@/hooks/useOrders';

const AdminDashboard = () => {
  const { storefront, loading } = useStorefrontContext();
  const navigate = useNavigate();
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics(storefront?.id);

  useEffect(() => {
    // If no storefront or not setup, redirect
    if (!loading && (!storefront || !storefront.setup_completed)) {
      navigate('/setup-wizard');
    }
  }, [storefront, loading, navigate]);

  const stats = [
    {
      title: 'Total Revenue',
      value: `${(analytics?.revenue.total || 0).toLocaleString()} DZD`,
      change: analytics?.revenue.growth ? `${analytics.revenue.growth > 0 ? '+' : ''}${analytics.revenue.growth.toFixed(1)}%` : '+0%',
      trend: (analytics?.revenue.growth || 0) >= 0 ? 'up' : 'down',
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-500',
      shadowColor: 'shadow-emerald-500/20',
    },
    {
      title: 'Orders',
      value: String(analytics?.orders.total || 0),
      change: `+${analytics?.orders.thisMonth || 0} this month`,
      trend: 'up',
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
      shadowColor: 'shadow-blue-500/20',
    },
    {
      title: 'Products',
      value: String(analytics?.products.total || 0),
      change: `${analytics?.products.published || 0} published`,
      trend: 'up',
      icon: Package,
      color: 'from-violet-500 to-purple-500',
      shadowColor: 'shadow-violet-500/20',
    },
    {
      title: 'Customers',
      value: String(analytics?.customers.total || 0),
      change: `+${analytics?.customers.newThisMonth || 0} this month`,
      trend: 'up',
      icon: Users,
      color: 'from-orange-500 to-amber-500',
      shadowColor: 'shadow-orange-500/20',
    },
  ];

  const quickActions = [
    {
      title: 'Add Product',
      description: 'Create a new product listing',
      icon: Plus,
      href: '/admin/products',
      color: 'bg-violet-500',
    },
    {
      title: 'Customize Store',
      description: 'Edit your storefront design',
      icon: Palette,
      href: '/admin/builder',
      color: 'bg-fuchsia-500',
    },
    {
      title: 'View Analytics',
      description: 'Check your store performance',
      icon: BarChart3,
      href: '/admin/analytics',
      color: 'bg-cyan-500',
    },
    {
      title: 'Store Settings',
      description: 'Configure your store options',
      icon: Settings,
      href: '/admin/settings',
      color: 'bg-orange-500',
    },
  ];

  const recentOrders = analytics?.recentOrders || [];

  const formatTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="space-y-8 p-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back! <span className="inline-block animate-wiggle">👋</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="gap-2"
            onClick={() => window.open(`/store/${storefront?.slug}`, '_blank')}
          >
            <Eye className="h-4 w-4" />
            Preview Store
            <ExternalLink className="h-3 w-3 ml-1" />
          </Button>
          <GlowButton onClick={() => navigate('/admin/products')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </GlowButton>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <SpotlightCard
            key={stat.title}
            className="animate-fade-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                  <span className={`flex items-center text-xs font-medium ${
                    stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="h-3 w-3 mr-0.5" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 mr-0.5" />
                    )}
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} shadow-lg ${stat.shadowColor}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action, index) => (
            <Link key={action.title} to={action.href}>
              <Card 
                variant="spotlight"
                className="hover-lift cursor-pointer h-full animate-fade-up"
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <CardContent className="p-4 flex items-start gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${action.color} shadow-lg`}>
                    <action.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Orders & Performance */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <Card variant="elevated">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest orders from your store</CardDescription>
            </div>
            <Link to="/admin/orders">
              <Button variant="ghost" size="sm">
                View All
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <ShoppingCart className="h-10 w-10 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20">
                        <Package className="h-5 w-5 text-violet-600" />
                      </div>
                      <div>
                        <p className="font-medium">{order.order_number}</p>
                        <p className="text-sm text-muted-foreground">{order.customer_name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{order.total.toLocaleString()} DZD</p>
                      <OrderStatusBadge status={order.status as OrderStatus} />
                  </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Performance Overview */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Your store metrics this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Revenue This Month */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Revenue This Month</span>
                  <span className="text-sm font-bold text-emerald-600">{(analytics?.revenue.thisMonth || 0).toLocaleString()} DZD</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500" 
                    style={{ width: `${Math.min(100, ((analytics?.revenue.thisMonth || 0) / Math.max(analytics?.revenue.lastMonth || 1, 1)) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Average Order Value */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Avg. Order Value</span>
                  <span className="text-sm font-bold text-blue-600">{Math.round(analytics?.orders.averageValue || 0).toLocaleString()} DZD</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-500" 
                    style={{ width: `${Math.min(100, ((analytics?.orders.averageValue || 0) / 10000) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Orders This Month */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Orders This Month</span>
                  <span className="text-sm font-bold text-orange-600">{analytics?.orders.thisMonth || 0}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500" 
                    style={{ width: `${Math.min(100, ((analytics?.orders.thisMonth || 0) / Math.max(analytics?.orders.total || 1, 1)) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Returning Customers */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Returning Customers</span>
                  <span className="text-sm font-bold text-violet-600">{analytics?.customers.returning || 0}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500" 
                    style={{ width: `${Math.min(100, ((analytics?.customers.returning || 0) / Math.max(analytics?.customers.total || 1, 1)) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Link to="/admin/analytics">
                <Button variant="outline" className="w-full gap-2">
                  <BarChart3 className="h-4 w-4" />
                  View Detailed Analytics
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Store Info */}
      {storefront && (
        <Card variant="spotlight">
          <CardHeader>
            <CardTitle className="text-lg">Store Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-sm text-muted-foreground">Store Name</p>
                <p className="font-medium">{storefront.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">URL</p>
                <p className="font-medium">/store/{storefront.slug}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-medium">
                  {storefront.is_published ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-600">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      Published
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-yellow-600">
                      <span className="h-2 w-2 rounded-full bg-yellow-500" />
                      Draft
                    </span>
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Template</p>
                <p className="font-medium capitalize">
                  {storefront.template_id?.replace(/-/g, ' ') || 'Custom'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdminDashboard;
