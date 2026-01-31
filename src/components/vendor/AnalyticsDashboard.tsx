"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Eye, 
  MousePointerClick, 
  ShoppingCart, 
  Users,
  Calendar,
  Download,
  RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnalyticsMetric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
}

interface StorefrontAnalytics {
  views: {
    total: number;
    unique: number;
    change: number;
  };
  clicks: {
    total: number;
    ctr: number;
    change: number;
  };
  conversions: {
    total: number;
    rate: number;
    change: number;
  };
  revenue: {
    total: number;
    average: number;
    change: number;
  };
  topBlocks: Array<{
    type: string;
    views: number;
    clicks: number;
    ctr: number;
  }>;
  traffic: Array<{
    date: string;
    views: number;
    clicks: number;
  }>;
}

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<StorefrontAnalytics | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`/api/vendor/analytics?range=${timeRange}`);
      // const data = await response.json();
      
      // Mock data for now
      await new Promise(resolve => setTimeout(resolve, 500));
      setAnalytics({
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
      });
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const metrics: AnalyticsMetric[] = analytics ? [
    {
      label: 'Total Views',
      value: analytics.views.total.toLocaleString(),
      change: analytics.views.change,
      trend: analytics.views.change > 0 ? 'up' : analytics.views.change < 0 ? 'down' : 'neutral',
      icon: <Eye className="h-4 w-4" />,
    },
    {
      label: 'Click Rate',
      value: `${analytics.clicks.ctr}%`,
      change: analytics.clicks.change,
      trend: analytics.clicks.change > 0 ? 'up' : analytics.clicks.change < 0 ? 'down' : 'neutral',
      icon: <MousePointerClick className="h-4 w-4" />,
    },
    {
      label: 'Conversions',
      value: analytics.conversions.total.toLocaleString(),
      change: analytics.conversions.change,
      trend: analytics.conversions.change > 0 ? 'up' : analytics.conversions.change < 0 ? 'down' : 'neutral',
      icon: <ShoppingCart className="h-4 w-4" />,
    },
    {
      label: 'Revenue',
      value: `${analytics.revenue.total.toLocaleString()} DZD`,
      change: analytics.revenue.change,
      trend: analytics.revenue.change > 0 ? 'up' : analytics.revenue.change < 0 ? 'down' : 'neutral',
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">
            Track your storefront performance and customer behavior
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={fetchAnalytics} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Time Range Selector */}
      <Tabs value={timeRange} onValueChange={(v) => setTimeRange(v as any)} className="w-full">
        <TabsList>
          <TabsTrigger value="7d">Last 7 days</TabsTrigger>
          <TabsTrigger value="30d">Last 30 days</TabsTrigger>
          <TabsTrigger value="90d">Last 90 days</TabsTrigger>
        </TabsList>

        <TabsContent value={timeRange} className="space-y-6 mt-6">
          {/* Metrics Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.label}
                  </CardTitle>
                  {metric.icon}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className={cn(
                    "text-xs flex items-center gap-1 mt-1",
                    metric.trend === 'up' && "text-green-600",
                    metric.trend === 'down' && "text-red-600",
                    metric.trend === 'neutral' && "text-muted-foreground"
                  )}>
                    {metric.trend === 'up' && '↑'}
                    {metric.trend === 'down' && '↓'}
                    {metric.change > 0 && '+'}{metric.change}% from last period
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Traffic Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Traffic Overview</CardTitle>
              <CardDescription>
                Daily views and clicks for the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-[300px] flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="h-[300px] flex items-end gap-1">
                  {analytics?.traffic.map((day, index) => {
                    const maxViews = Math.max(...(analytics?.traffic.map(d => d.views) || [0]));
                    const height = (day.views / maxViews) * 100;
                    return (
                      <div
                        key={index}
                        className="flex-1 group relative"
                        style={{ height: '100%' }}
                      >
                        <div
                          className="bg-primary/20 hover:bg-primary/30 transition-colors rounded-t"
                          style={{ height: `${height}%`, marginTop: `${100 - height}%` }}
                        >
                          <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg whitespace-nowrap z-10">
                            {day.date}<br />
                            Views: {day.views}<br />
                            Clicks: {day.clicks}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top Performing Blocks */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Blocks</CardTitle>
              <CardDescription>
                Blocks with the highest engagement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics?.topBlocks.map((block, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium capitalize">
                          {block.type.replace('-', ' ')}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {block.views.toLocaleString()} views
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{block.ctr}%</p>
                      <p className="text-sm text-muted-foreground">CTR</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Insights & Recommendations</CardTitle>
              <CardDescription>
                AI-powered suggestions to improve your storefront
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900 dark:text-blue-100">
                      Strong Performance
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Your hero banner has a 18.7% click-through rate, which is above average. Consider using similar designs for other blocks.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                  <Users className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900 dark:text-amber-100">
                      Optimization Opportunity
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Your conversion rate dropped by 2.1%. Try adding more trust badges or customer testimonials to build confidence.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <Calendar className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900 dark:text-green-100">
                      Best Time to Post
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Your traffic peaks between 2 PM - 6 PM. Schedule promotions during these hours for maximum impact.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
