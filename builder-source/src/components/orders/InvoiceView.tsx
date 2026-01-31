import { forwardRef } from 'react';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';

interface OrderItem {
  id: string;
  product_name: string;
  variant_name?: string | null;
  sku?: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface InvoiceOrder {
  order_number: string;
  created_at: string;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  payment_method: string | null;
  payment_status: string;
  status: string;
  shipping_address: Record<string, unknown> | null;
  subtotal: number;
  shipping_cost: number;
  discount_amount: number;
  tax_amount: number;
  total: number;
  notes: string | null;
  order_items?: OrderItem[];
}

interface InvoiceViewProps {
  order: InvoiceOrder;
  storeName?: string;
  storeAddress?: string;
  storePhone?: string;
  storeEmail?: string;
}

export const InvoiceView = forwardRef<HTMLDivElement, InvoiceViewProps>(
  ({ order, storeName = 'Store', storeAddress, storePhone, storeEmail }, ref) => {
    const shippingAddress = order.shipping_address as {
      firstName?: string;
      lastName?: string;
      street?: string;
      city?: string;
      state?: string;
      postalCode?: string;
      phone?: string;
    } | null;

    return (
      <div ref={ref} className="bg-white p-8 max-w-3xl mx-auto text-black" style={{ fontFamily: 'Arial, sans-serif' }}>
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold">{storeName}</h1>
            {storeAddress && <p className="text-sm text-gray-600 mt-1">{storeAddress}</p>}
            {storePhone && <p className="text-sm text-gray-600">{storePhone}</p>}
            {storeEmail && <p className="text-sm text-gray-600">{storeEmail}</p>}
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold">INVOICE</h2>
            <p className="text-sm text-gray-600 mt-1">#{order.order_number}</p>
            <p className="text-sm text-gray-600">
              Date: {format(new Date(order.created_at), 'MMM d, yyyy')}
            </p>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Customer & Shipping Info */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase mb-2">Bill To</h3>
            <p className="font-medium">{order.customer_name}</p>
            {order.customer_email && <p className="text-sm text-gray-600">{order.customer_email}</p>}
            {order.customer_phone && <p className="text-sm text-gray-600">{order.customer_phone}</p>}
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase mb-2">Ship To</h3>
            {shippingAddress ? (
              <>
                <p className="font-medium">
                  {shippingAddress.firstName} {shippingAddress.lastName}
                </p>
                <p className="text-sm text-gray-600">{shippingAddress.street}</p>
                <p className="text-sm text-gray-600">
                  {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
                </p>
                {shippingAddress.phone && (
                  <p className="text-sm text-gray-600">{shippingAddress.phone}</p>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-600">Same as billing</p>
            )}
          </div>
        </div>

        {/* Order Info */}
        <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded">
          <div>
            <p className="text-xs text-gray-500 uppercase">Payment Method</p>
            <p className="font-medium capitalize">{order.payment_method?.replace('_', ' ') || 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Payment Status</p>
            <p className="font-medium capitalize">{order.payment_status}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Order Status</p>
            <p className="font-medium capitalize">{order.status}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full mb-8">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 font-semibold text-sm">Item</th>
              <th className="text-center py-3 font-semibold text-sm w-20">Qty</th>
              <th className="text-right py-3 font-semibold text-sm w-28">Unit Price</th>
              <th className="text-right py-3 font-semibold text-sm w-28">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.order_items?.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-3">
                  <p className="font-medium">{item.product_name}</p>
                  {item.variant_name && (
                    <p className="text-sm text-gray-500">{item.variant_name}</p>
                  )}
                  {item.sku && (
                    <p className="text-xs text-gray-400">SKU: {item.sku}</p>
                  )}
                </td>
                <td className="text-center py-3">{item.quantity}</td>
                <td className="text-right py-3">{Number(item.unit_price).toLocaleString()} DZD</td>
                <td className="text-right py-3">{Number(item.total_price).toLocaleString()} DZD</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-64">
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Subtotal</span>
              <span>{Number(order.subtotal).toLocaleString()} DZD</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Shipping</span>
              <span>{Number(order.shipping_cost).toLocaleString()} DZD</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between py-2 text-green-600">
                <span>Discount</span>
                <span>-{Number(order.discount_amount).toLocaleString()} DZD</span>
              </div>
            )}
            {order.tax_amount > 0 && (
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Tax</span>
                <span>{Number(order.tax_amount).toLocaleString()} DZD</span>
              </div>
            )}
            <Separator className="my-2" />
            <div className="flex justify-between py-2 font-bold text-lg">
              <span>Total</span>
              <span>{Number(order.total).toLocaleString()} DZD</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {order.notes && (
          <div className="mb-8 p-4 bg-gray-50 rounded">
            <h3 className="font-semibold text-sm text-gray-500 uppercase mb-2">Order Notes</h3>
            <p className="text-sm text-gray-600">{order.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 pt-4 border-t">
          <p>Thank you for your order!</p>
          <p className="mt-1">If you have any questions, please contact us.</p>
        </div>
      </div>
    );
  }
);

InvoiceView.displayName = 'InvoiceView';
