import { useState, useRef } from 'react';
import { format } from 'date-fns';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Send,
  Printer
} from 'lucide-react';
import { OrderStatusBadge, PaymentStatusBadge } from './OrderStatusBadge';
import { OrderTimeline } from './OrderTimeline';
import { InvoiceView } from './InvoiceView';
import { useOrder, useUpdateOrderStatus, useAddOrderNote, type OrderStatus } from '@/hooks/useOrders';
import { cn } from '@/lib/utils';

interface OrderDetailProps {
  orderId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusOptions: { value: OrderStatus; label: string; icon: React.ElementType }[] = [
  { value: 'pending', label: 'Pending', icon: Package },
  { value: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { value: 'processing', label: 'Processing', icon: Package },
  { value: 'shipped', label: 'Shipped', icon: Truck },
  { value: 'delivered', label: 'Delivered', icon: CheckCircle },
  { value: 'cancelled', label: 'Cancelled', icon: XCircle },
];

export const OrderDetail = ({ orderId, open, onOpenChange }: OrderDetailProps) => {
  const { data: order, isLoading } = useOrder(orderId || undefined);
  const updateStatus = useUpdateOrderStatus();
  const addNote = useAddOrderNote();
  const [note, setNote] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (orderId) {
      updateStatus.mutate({ orderId, status: newStatus });
    }
  };

  const handleAddNote = () => {
    if (orderId && note.trim()) {
      addNote.mutate({ orderId, note: note.trim(), isInternal: true });
      setNote('');
    }
  };

  const handlePrintInvoice = () => {
    setShowInvoice(true);
    setTimeout(() => {
      if (invoiceRef.current) {
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <title>Invoice - ${order?.order_number}</title>
                <style>
                  body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
                  * { box-sizing: border-box; }
                </style>
              </head>
              <body>
                ${invoiceRef.current.innerHTML}
              </body>
            </html>
          `);
          printWindow.document.close();
          printWindow.print();
        }
      }
      setShowInvoice(false);
    }, 100);
  };

  const formatAddress = (address: Record<string, unknown> | null) => {
    if (!address) return 'No address provided';
    const parts = [
      address.street,
      address.city,
      address.state,
      address.postal_code,
      address.country,
    ].filter(Boolean);
    return parts.join(', ') || 'No address provided';
  };

  if (!open) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-3">
              <span>Order {order?.order_number}</span>
              {order && <OrderStatusBadge status={order.status} />}
            </SheetTitle>
            <Button variant="outline" size="sm" className="gap-2" onClick={handlePrintInvoice}>
              <Printer className="h-4 w-4" />
              Print Invoice
            </Button>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-80px)]">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
            </div>
          ) : order ? (
            <div className="p-6 space-y-6">
              {/* Order Info */}
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Date:</span>{' '}
                  <span className="font-medium">{format(new Date(order.created_at), 'PPP p')}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Payment:</span>{' '}
                  <PaymentStatusBadge status={order.payment_status} />
                </div>
                <div>
                  <span className="text-muted-foreground">Method:</span>{' '}
                  <span className="font-medium capitalize">{order.payment_method || 'N/A'}</span>
                </div>
              </div>

              {/* Status Update */}
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Update Status</CardTitle>
                </CardHeader>
                <CardContent className="py-3">
                  <div className="flex flex-wrap gap-2">
                    {statusOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={order.status === option.value ? 'default' : 'outline'}
                        size="sm"
                        className="gap-2"
                        onClick={() => handleStatusChange(option.value)}
                        disabled={updateStatus.isPending}
                      >
                        <option.icon className="h-4 w-4" />
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Customer Info */}
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-3 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{order.customer_name || 'Guest Customer'}</span>
                  </div>
                  {order.customer_email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{order.customer_email}</span>
                    </div>
                  )}
                  {order.customer_phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{order.customer_phone}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <span>{formatAddress(order.shipping_address)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    Order Items ({order.order_items?.length || 0})
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-3">
                  <div className="space-y-3">
                    {order.order_items?.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{item.product_name}</p>
                          {item.variant_name && (
                            <p className="text-muted-foreground text-xs">{item.variant_name}</p>
                          )}
                          {item.sku && (
                            <p className="text-muted-foreground text-xs">SKU: {item.sku}</p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p>{item.quantity} × {Number(item.unit_price).toLocaleString()} DZD</p>
                          <p className="font-medium">{Number(item.total_price).toLocaleString()} DZD</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  {/* Totals */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{Number(order.subtotal).toLocaleString()} DZD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{Number(order.shipping_cost).toLocaleString()} DZD</span>
                    </div>
                    {Number(order.discount_amount) > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-{Number(order.discount_amount).toLocaleString()} DZD</span>
                      </div>
                    )}
                    {Number(order.tax_amount) > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax</span>
                        <span>{Number(order.tax_amount).toLocaleString()} DZD</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-bold text-base">
                      <span>Total</span>
                      <span>{Number(order.total).toLocaleString()} DZD</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Internal Notes</CardTitle>
                </CardHeader>
                <CardContent className="py-3 space-y-3">
                  {order.internal_notes && (
                    <p className="text-sm bg-muted p-3 rounded-lg">{order.internal_notes}</p>
                  )}
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Add a note..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                  <Button 
                    size="sm" 
                    className="gap-2"
                    onClick={handleAddNote}
                    disabled={!note.trim() || addNote.isPending}
                  >
                    <Send className="h-4 w-4" />
                    Add Note
                  </Button>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader className="py-3">
                  <CardTitle className="text-sm">Activity Timeline</CardTitle>
                </CardHeader>
                <CardContent className="py-3">
                  <OrderTimeline events={order.order_timeline || []} />
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="flex items-center justify-center py-12 text-muted-foreground">
              Order not found
            </div>
          )}
        </ScrollArea>
      </SheetContent>

      {/* Hidden Invoice for printing */}
      {showInvoice && order && (
        <div className="fixed left-[-9999px]">
          <InvoiceView ref={invoiceRef} order={order} />
        </div>
      )}
    </Sheet>
  );
};
