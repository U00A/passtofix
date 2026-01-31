import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { OrderStatus, PaymentStatus } from '@/hooks/useOrders';

interface OrderStatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

const statusConfig: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
  confirmed: { label: 'Confirmed', className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  processing: { label: 'Processing', className: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
  shipped: { label: 'Shipped', className: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
  delivered: { label: 'Delivered', className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  cancelled: { label: 'Cancelled', className: 'bg-red-500/10 text-red-600 border-red-500/20' },
  refunded: { label: 'Refunded', className: 'bg-gray-500/10 text-gray-600 border-gray-500/20' },
};

export const OrderStatusBadge = ({ status, className }: OrderStatusBadgeProps) => {
  const config = statusConfig[status];
  
  return (
    <Badge 
      variant="outline" 
      className={cn('font-medium', config.className, className)}
    >
      {config.label}
    </Badge>
  );
};

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

const paymentStatusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
  paid: { label: 'Paid', className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  failed: { label: 'Failed', className: 'bg-red-500/10 text-red-600 border-red-500/20' },
  refunded: { label: 'Refunded', className: 'bg-gray-500/10 text-gray-600 border-gray-500/20' },
};

export const PaymentStatusBadge = ({ status, className }: PaymentStatusBadgeProps) => {
  const config = paymentStatusConfig[status];
  
  return (
    <Badge 
      variant="outline" 
      className={cn('font-medium', config.className, className)}
    >
      {config.label}
    </Badge>
  );
};
