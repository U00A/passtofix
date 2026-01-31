import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Minus, Trash2, Search, Loader2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useProducts } from '@/hooks/useProducts';
import { useQueryClient } from '@tanstack/react-query';

const orderSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required').max(100),
  customerEmail: z.string().email('Invalid email').max(255).optional().or(z.literal('')),
  customerPhone: z.string().min(8, 'Phone is required').max(20),
  street: z.string().min(5, 'Address is required').max(200),
  city: z.string().min(2, 'City is required').max(100),
  state: z.string().min(2, 'State is required').max(100),
  paymentMethod: z.enum(['cod', 'bank_transfer', 'card']),
  paymentStatus: z.enum(['pending', 'paid']),
  notes: z.string().max(500).optional(),
});

type OrderFormData = z.infer<typeof orderSchema>;

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CreateOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  storefrontId: string;
}

export const CreateOrderModal = ({ open, onOpenChange, storefrontId }: CreateOrderModalProps) => {
  const queryClient = useQueryClient();
  const { products, isLoading: productsLoading } = useProducts(storefrontId);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [productSearch, setProductSearch] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      street: '',
      city: '',
      state: '',
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      notes: '',
    },
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.sku?.toLowerCase().includes(productSearch.toLowerCase())
  );

  const addProduct = (product: typeof products[0]) => {
    const images = product.images as Array<{ url: string }> | null;
    const existingIndex = orderItems.findIndex(item => item.productId === product.id);

    if (existingIndex >= 0) {
      const updated = [...orderItems];
      updated[existingIndex].quantity += 1;
      setOrderItems(updated);
    } else {
      setOrderItems([...orderItems, {
        productId: product.id,
        name: product.name,
        price: product.sale_price || product.regular_price,
        quantity: 1,
        image: images?.[0]?.url,
      }]);
    }
    setProductSearch('');
  };

  const updateQuantity = (productId: string, delta: number) => {
    setOrderItems(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (productId: string) => {
    setOrderItems(prev => prev.filter(item => item.productId !== productId));
  };

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 500;
  const total = subtotal + shipping;

  const onSubmit = async (data: OrderFormData) => {
    if (orderItems.length === 0) {
      toast.error('Please add at least one product');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          storefront_id: storefrontId,
          order_number: orderNumber,
          customer_name: data.customerName,
          customer_email: data.customerEmail || null,
          customer_phone: data.customerPhone,
          status: 'confirmed',
          payment_status: data.paymentStatus,
          payment_method: data.paymentMethod,
          subtotal: subtotal,
          shipping_cost: shipping,
          tax_amount: 0,
          discount_amount: 0,
          total: total,
          shipping_address: {
            street: data.street,
            city: data.city,
            state: data.state,
          },
          notes: data.notes || null,
          internal_notes: 'Created manually by admin',
        })
        .select()
        .single();

      if (orderError) throw orderError;

      const items = orderItems.map(item => ({
        order_id: order.id,
        product_id: item.productId,
        product_name: item.name,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
        product_snapshot: { image: item.image, price: item.price },
      }));

      await supabase.from('order_items').insert(items);
      await supabase.from('order_timeline').insert({
        order_id: order.id,
        event_type: 'created',
        description: 'Order created manually by admin',
      });

      toast.success(`Order ${orderNumber} created successfully`);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      onOpenChange(false);
      form.reset();
      setOrderItems([]);

    } catch (error) {
      console.error('Create order error:', error);
      toast.error('Failed to create order');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Create New Order</DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left: Customer Info */}
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Customer Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Customer Name *</Label>
                      <Input {...form.register('customerName')} placeholder="Full name" />
                      {form.formState.errors.customerName && (
                        <p className="text-xs text-destructive">{form.formState.errors.customerName.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Phone *</Label>
                      <Input {...form.register('customerPhone')} placeholder="+213 555 123 456" />
                      {form.formState.errors.customerPhone && (
                        <p className="text-xs text-destructive">{form.formState.errors.customerPhone.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Email (Optional)</Label>
                      <Input {...form.register('customerEmail')} type="email" placeholder="email@example.com" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Street Address *</Label>
                      <Input {...form.register('street')} placeholder="123 Rue Example" />
                      {form.formState.errors.street && (
                        <p className="text-xs text-destructive">{form.formState.errors.street.message}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>City *</Label>
                        <Input {...form.register('city')} placeholder="City" />
                      </div>
                      <div className="space-y-2">
                        <Label>Wilaya *</Label>
                        <Input {...form.register('state')} placeholder="Wilaya" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Payment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>Payment Method</Label>
                        <Select
                          defaultValue="cod"
                          onValueChange={(v) => form.setValue('paymentMethod', v as 'cod' | 'bank_transfer' | 'card')}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cod">Cash on Delivery</SelectItem>
                            <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                            <SelectItem value="card">Card</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Payment Status</Label>
                        <Select
                          defaultValue="pending"
                          onValueChange={(v) => form.setValue('paymentStatus', v as 'pending' | 'paid')}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Notes (Optional)</Label>
                      <Textarea {...form.register('notes')} placeholder="Order notes..." rows={2} />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right: Products */}
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Products</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search products..."
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        className="pl-9"
                      />
                    </div>

                    {productSearch && (
                      <div className="border rounded-lg max-h-48 overflow-y-auto">
                        {productsLoading ? (
                          <div className="p-4 text-center">
                            <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                          </div>
                        ) : filteredProducts.length === 0 ? (
                          <div className="p-4 text-center text-sm text-muted-foreground">
                            No products found
                          </div>
                        ) : (
                          filteredProducts.slice(0, 5).map(product => {
                            const images = product.images as Array<{ url: string }> | null;
                            return (
                              <button
                                key={product.id}
                                type="button"
                                onClick={() => addProduct(product)}
                                className="w-full flex items-center gap-3 p-3 hover:bg-muted text-left border-b last:border-0"
                              >
                                <div className="w-10 h-10 rounded bg-muted overflow-hidden">
                                  {images?.[0]?.url ? (
                                    <img src={images[0].url} alt="" className="w-full h-full object-cover" />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <Package className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm truncate">{product.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {(product.sale_price || product.regular_price).toLocaleString()} DZD
                                  </p>
                                </div>
                                <Plus className="h-4 w-4" />
                              </button>
                            );
                          })
                        )}
                      </div>
                    )}

                    {/* Selected Items */}
                    <div className="space-y-2">
                      {orderItems.length === 0 ? (
                        <div className="border border-dashed rounded-lg p-8 text-center">
                          <Package className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">
                            Search and add products to the order
                          </p>
                        </div>
                      ) : (
                        orderItems.map(item => (
                          <div key={item.productId} className="flex items-center gap-3 p-3 border rounded-lg">
                            <div className="w-10 h-10 rounded bg-muted overflow-hidden">
                              {item.image ? (
                                <img src={item.image} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Package className="h-4 w-4 text-muted-foreground" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{item.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {item.price.toLocaleString()} DZD
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => updateQuantity(item.productId, -1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center text-sm">{item.quantity}</span>
                              <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => updateQuantity(item.productId, 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-destructive"
                                onClick={() => removeItem(item.productId)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Order Summary */}
                {orderItems.length > 0 && (
                  <Card>
                    <CardContent className="pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{subtotal.toLocaleString()} DZD</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>{shipping.toLocaleString()} DZD</span>
                      </div>
                      <div className="flex justify-between font-semibold pt-2 border-t">
                        <span>Total</span>
                        <span>{total.toLocaleString()} DZD</span>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting || orderItems.length === 0}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Order'
                )}
              </Button>
            </div>
          </form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
