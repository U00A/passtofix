import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Order {
  id: string;
  storefront_id: string;
  order_number: string;
  customer_id: string | null;
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: 'cod' | 'card' | 'bank_transfer' | null;
  subtotal: number;
  shipping_cost: number;
  tax_amount: number;
  discount_amount: number;
  total: number;
  shipping_address: Record<string, unknown> | null;
  billing_address: Record<string, unknown> | null;
  notes: string | null;
  internal_notes: string | null;
  shipped_at: string | null;
  delivered_at: string | null;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
  order_timeline?: OrderTimelineEvent[];
  customers?: Customer | null;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  variant_id: string | null;
  product_name: string;
  variant_name: string | null;
  sku: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
  product_snapshot: Record<string, unknown> | null;
  created_at: string;
}

export interface OrderTimelineEvent {
  id: string;
  order_id: string;
  event_type: string;
  description: string;
  metadata: Record<string, unknown> | null;
  created_by: string | null;
  created_at: string;
}

export interface Customer {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
}

interface UseOrdersOptions {
  storefrontId: string | undefined;
  status?: OrderStatus | 'all';
  search?: string;
}

export const useOrders = ({ storefrontId, status = 'all', search = '' }: UseOrdersOptions) => {
  return useQuery({
    queryKey: ['orders', storefrontId, status, search],
    queryFn: async () => {
      if (!storefrontId) return [];
      
      let query = supabase
        .from('orders')
        .select(`
          *,
          order_items(*),
          customers(id, first_name, last_name, email)
        `)
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });

      if (status !== 'all') {
        query = query.eq('status', status);
      }

      if (search) {
        query = query.or(`order_number.ilike.%${search}%,customer_name.ilike.%${search}%,customer_email.ilike.%${search}%`);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Order[];
    },
    enabled: !!storefrontId,
  });
};

export const useOrder = (orderId: string | undefined) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      if (!orderId) return null;

      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items(*),
          order_timeline(*),
          customers(*)
        `)
        .eq('id', orderId)
        .maybeSingle();

      if (error) throw error;
      return data as Order | null;
    },
    enabled: !!orderId,
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ orderId, status, description }: { orderId: string; status: OrderStatus; description?: string }) => {
      // Update order status
      const updateData: Record<string, unknown> = { status };
      
      if (status === 'shipped') {
        updateData.shipped_at = new Date().toISOString();
      } else if (status === 'delivered') {
        updateData.delivered_at = new Date().toISOString();
      }

      const { error: orderError } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', orderId);

      if (orderError) throw orderError;

      // Add timeline event
      const { error: timelineError } = await supabase
        .from('order_timeline')
        .insert({
          order_id: orderId,
          event_type: status === 'pending' ? 'status_changed' : status,
          description: description || `Order status changed to ${status}`,
        });

      if (timelineError) throw timelineError;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order'] });
      toast({ title: 'Order updated', description: 'Order status has been updated.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useAddOrderNote = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ orderId, note, isInternal }: { orderId: string; note: string; isInternal: boolean }) => {
      if (isInternal) {
        const { error } = await supabase
          .from('orders')
          .update({ internal_notes: note })
          .eq('id', orderId);
        if (error) throw error;
      }

      const { error: timelineError } = await supabase
        .from('order_timeline')
        .insert({
          order_id: orderId,
          event_type: 'note_added',
          description: note,
          metadata: { is_internal: isInternal },
        });

      if (timelineError) throw timelineError;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order'] });
      toast({ title: 'Note added', description: 'Note has been added to the order.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useOrderStats = (storefrontId: string | undefined) => {
  return useQuery({
    queryKey: ['order-stats', storefrontId],
    queryFn: async () => {
      if (!storefrontId) return null;

      const { data, error } = await supabase
        .from('orders')
        .select('status, total, payment_status')
        .eq('storefront_id', storefrontId);

      if (error) throw error;

      const stats = {
        total: data.length,
        pending: data.filter(o => o.status === 'pending').length,
        processing: data.filter(o => o.status === 'processing').length,
        shipped: data.filter(o => o.status === 'shipped').length,
        delivered: data.filter(o => o.status === 'delivered').length,
        cancelled: data.filter(o => o.status === 'cancelled').length,
        revenue: data.filter(o => o.payment_status === 'paid').reduce((sum, o) => sum + Number(o.total), 0),
      };

      return stats;
    },
    enabled: !!storefrontId,
  });
};
