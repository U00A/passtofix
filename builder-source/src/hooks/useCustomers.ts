import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Customer {
  id: string;
  storefront_id: string;
  email: string | null;
  phone: string | null;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  notes: string | null;
  tags: string[];
  accepts_marketing: boolean;
  total_orders: number;
  total_spent: number;
  last_order_at: string | null;
  created_at: string;
  updated_at: string;
  customer_addresses?: CustomerAddress[];
}

export interface CustomerAddress {
  id: string;
  customer_id: string;
  label: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  street: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

interface UseCustomersOptions {
  storefrontId: string | undefined;
  search?: string;
  tag?: string;
}

export const useCustomers = ({ storefrontId, search = '', tag }: UseCustomersOptions) => {
  return useQuery({
    queryKey: ['customers', storefrontId, search, tag],
    queryFn: async () => {
      if (!storefrontId) return [];

      let query = supabase
        .from('customers')
        .select('*, customer_addresses(*)')
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });

      if (search) {
        query = query.or(`first_name.ilike.%${search}%,last_name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`);
      }

      if (tag) {
        query = query.contains('tags', [tag]);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Customer[];
    },
    enabled: !!storefrontId,
  });
};

export const useCustomer = (customerId: string | undefined) => {
  return useQuery({
    queryKey: ['customer', customerId],
    queryFn: async () => {
      if (!customerId) return null;

      const { data, error } = await supabase
        .from('customers')
        .select('*, customer_addresses(*)')
        .eq('id', customerId)
        .maybeSingle();

      if (error) throw error;
      return data as Customer | null;
    },
    enabled: !!customerId,
  });
};

export const useCreateCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (customer: Omit<Customer, 'id' | 'created_at' | 'updated_at' | 'customer_addresses'>) => {
      const { data, error } = await supabase
        .from('customers')
        .insert(customer)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      toast({ title: 'Customer created', description: 'New customer has been added.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Customer> & { id: string }) => {
      const { data, error } = await supabase
        .from('customers')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer'] });
      toast({ title: 'Customer updated', description: 'Customer information has been updated.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (customerId: string) => {
      const { error } = await supabase
        .from('customers')
        .delete()
        .eq('id', customerId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      toast({ title: 'Customer deleted', description: 'Customer has been removed.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useCustomerStats = (storefrontId: string | undefined) => {
  return useQuery({
    queryKey: ['customer-stats', storefrontId],
    queryFn: async () => {
      if (!storefrontId) return null;

      const { data, error } = await supabase
        .from('customers')
        .select('id, total_orders, total_spent, accepts_marketing, created_at')
        .eq('storefront_id', storefrontId);

      if (error) throw error;

      const now = new Date();
      const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));

      return {
        total: data.length,
        newThisMonth: data.filter(c => new Date(c.created_at) >= thirtyDaysAgo).length,
        acceptsMarketing: data.filter(c => c.accepts_marketing).length,
        avgOrderValue: data.length > 0 
          ? data.reduce((sum, c) => sum + Number(c.total_spent), 0) / data.filter(c => c.total_orders > 0).length || 0
          : 0,
        topSpenders: [...data].sort((a, b) => Number(b.total_spent) - Number(a.total_spent)).slice(0, 5),
      };
    },
    enabled: !!storefrontId,
  });
};
