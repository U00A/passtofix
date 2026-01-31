import { useState, useRef } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  ShoppingCart, 
  Search, 
  Package,
  Eye,
  TrendingUp,
  Clock,
  Truck,
  CheckCircle,
  Plus,
  Printer,
} from 'lucide-react';
import { useStorefrontContext } from '@/contexts/StorefrontContext';
import { useOrders, useOrderStats, type OrderStatus } from '@/hooks/useOrders';
import { OrderStatusBadge, PaymentStatusBadge } from '@/components/orders/OrderStatusBadge';
import { OrderDetail } from '@/components/orders/OrderDetail';
import { CreateOrderModal } from '@/components/orders/CreateOrderModal';
import { StatsCard } from '@/components/analytics/StatsCard';

const AdminOrders = () => {
  const { storefront } = useStorefrontContext();
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [createOrderOpen, setCreateOrderOpen] = useState(false);

  const { data: orders, isLoading } = useOrders({
    storefrontId: storefront?.id,
    status: statusFilter,
    search,
  });

  const { data: stats } = useOrderStats(storefront?.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">View and manage customer orders</p>
        </div>
        <Button onClick={() => setCreateOrderOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Order
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Orders"
          value={stats?.total || 0}
          icon={ShoppingCart}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-500/10"
        />
        <StatsCard
          title="Pending"
          value={stats?.pending || 0}
          icon={Clock}
          iconColor="text-yellow-600"
          iconBgColor="bg-yellow-500/10"
        />
        <StatsCard
          title="In Transit"
          value={stats?.shipped || 0}
          icon={Truck}
          iconColor="text-purple-600"
          iconBgColor="bg-purple-500/10"
        />
        <StatsCard
          title="Total Revenue"
          value={`${(stats?.revenue || 0).toLocaleString()}`}
          suffix="DZD"
          icon={TrendingUp}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-500/10"
        />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="text-lg">All Orders</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-full sm:w-[250px]"
                />
              </div>
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as OrderStatus | 'all')}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : !orders || orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
              <CardTitle className="text-xl mb-2">No orders yet</CardTitle>
              <CardDescription className="max-w-sm">
                When customers place orders, they'll appear here. You'll be able to track, manage, and fulfill orders from this page.
              </CardDescription>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow 
                      key={order.id} 
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      <TableCell className="font-medium">{order.order_number}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer_name || 'Guest'}</p>
                          {order.customer_email && (
                            <p className="text-xs text-muted-foreground">{order.customer_email}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <OrderStatusBadge status={order.status} />
                      </TableCell>
                      <TableCell>
                        <PaymentStatusBadge status={order.payment_status} />
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {order.order_items?.length || 0} items
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {Number(order.total).toLocaleString()} DZD
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {format(new Date(order.created_at), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Detail Sheet */}
      <OrderDetail
        orderId={selectedOrderId}
        open={!!selectedOrderId}
        onOpenChange={(open) => !open && setSelectedOrderId(null)}
      />

      {/* Create Order Modal */}
      {storefront?.id && (
        <CreateOrderModal
          open={createOrderOpen}
          onOpenChange={setCreateOrderOpen}
          storefrontId={storefront.id}
        />
      )}
    </div>
  );
};

export default AdminOrders;
