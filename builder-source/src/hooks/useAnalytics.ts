import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface AnalyticsData {
  revenue: {
    total: number;
    thisMonth: number;
    lastMonth: number;
    growth: number;
  };
  orders: {
    total: number;
    thisMonth: number;
    byStatus: Record<string, number>;
    averageValue: number;
  };
  customers: {
    total: number;
    newThisMonth: number;
    returning: number;
  };
  products: {
    total: number;
    published: number;
    outOfStock: number;
  };
  topProducts: Array<{
    id: string;
    name: string;
    sold: number;
    revenue: number;
  }>;
  recentOrders: Array<{
    id: string;
    order_number: string;
    customer_name: string;
    total: number;
    status: string;
    created_at: string;
  }>;
  revenueByDay: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
}

export const useAnalytics = (storefrontId: string | undefined) => {
  return useQuery({
    queryKey: ['analytics', storefrontId],
    queryFn: async (): Promise<AnalyticsData | null> => {
      if (!storefrontId) return null;

      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      // Fetch orders
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('id, order_number, customer_name, total, status, payment_status, created_at')
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });

      if (ordersError) throw ordersError;

      // Fetch customers
      const { data: customers, error: customersError } = await supabase
        .from('customers')
        .select('id, total_orders, created_at')
        .eq('storefront_id', storefrontId);

      if (customersError) throw customersError;

      // Fetch products
      const { data: products, error: productsError } = await supabase
        .from('products')
        .select('id, name, is_published, stock_status')
        .eq('storefront_id', storefrontId);

      if (productsError) throw productsError;

      // Fetch order items for top products
      const { data: orderItems, error: itemsError } = await supabase
        .from('order_items')
        .select(`
          product_id,
          product_name,
          quantity,
          total_price,
          order_id
        `)
        .in('order_id', orders?.map(o => o.id) || []);

      if (itemsError) throw itemsError;

      // Calculate revenue metrics
      const paidOrders = orders?.filter(o => o.payment_status === 'paid') || [];
      const totalRevenue = paidOrders.reduce((sum, o) => sum + Number(o.total), 0);
      
      const thisMonthOrders = paidOrders.filter(o => new Date(o.created_at) >= startOfMonth);
      const thisMonthRevenue = thisMonthOrders.reduce((sum, o) => sum + Number(o.total), 0);
      
      const lastMonthOrders = paidOrders.filter(o => {
        const date = new Date(o.created_at);
        return date >= startOfLastMonth && date <= endOfLastMonth;
      });
      const lastMonthRevenue = lastMonthOrders.reduce((sum, o) => sum + Number(o.total), 0);
      
      const revenueGrowth = lastMonthRevenue > 0 
        ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 
        : 0;

      // Order status breakdown
      const ordersByStatus: Record<string, number> = {};
      orders?.forEach(o => {
        ordersByStatus[o.status] = (ordersByStatus[o.status] || 0) + 1;
      });

      // Customer metrics
      const newCustomers = customers?.filter(c => new Date(c.created_at) >= startOfMonth).length || 0;
      const returningCustomers = customers?.filter(c => c.total_orders > 1).length || 0;

      // Top products
      const productSales: Record<string, { name: string; sold: number; revenue: number }> = {};
      orderItems?.forEach(item => {
        if (item.product_id) {
          if (!productSales[item.product_id]) {
            productSales[item.product_id] = { name: item.product_name, sold: 0, revenue: 0 };
          }
          productSales[item.product_id].sold += item.quantity;
          productSales[item.product_id].revenue += Number(item.total_price);
        }
      });

      const topProducts = Object.entries(productSales)
        .map(([id, data]) => ({ id, ...data }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

      // Revenue by day (last 30 days)
      const revenueByDay: Record<string, { revenue: number; orders: number }> = {};
      for (let i = 0; i < 30; i++) {
        const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
        const dateStr = date.toISOString().split('T')[0];
        revenueByDay[dateStr] = { revenue: 0, orders: 0 };
      }

      paidOrders.forEach(o => {
        const dateStr = new Date(o.created_at).toISOString().split('T')[0];
        if (revenueByDay[dateStr]) {
          revenueByDay[dateStr].revenue += Number(o.total);
          revenueByDay[dateStr].orders += 1;
        }
      });

      const revenueByDayArray = Object.entries(revenueByDay)
        .map(([date, data]) => ({ date, ...data }))
        .sort((a, b) => a.date.localeCompare(b.date));

      return {
        revenue: {
          total: totalRevenue,
          thisMonth: thisMonthRevenue,
          lastMonth: lastMonthRevenue,
          growth: revenueGrowth,
        },
        orders: {
          total: orders?.length || 0,
          thisMonth: thisMonthOrders.length,
          byStatus: ordersByStatus,
          averageValue: paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0,
        },
        customers: {
          total: customers?.length || 0,
          newThisMonth: newCustomers,
          returning: returningCustomers,
        },
        products: {
          total: products?.length || 0,
          published: products?.filter(p => p.is_published).length || 0,
          outOfStock: products?.filter(p => p.stock_status === 'out_of_stock').length || 0,
        },
        topProducts,
        recentOrders: (orders || []).slice(0, 5).map(o => ({
          id: o.id,
          order_number: o.order_number,
          customer_name: o.customer_name || 'Guest',
          total: Number(o.total),
          status: o.status,
          created_at: o.created_at,
        })),
        revenueByDay: revenueByDayArray,
      };
    },
    enabled: !!storefrontId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
