import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type DiscountType = 'percentage' | 'fixed_amount' | 'free_shipping';
export type AppliesTo = 'all' | 'specific_products' | 'specific_collections';

export interface DiscountCode {
  id: string;
  storefront_id: string;
  code: string;
  type: DiscountType;
  value: number;
  min_purchase_amount: number;
  max_uses: number | null;
  current_uses: number;
  max_uses_per_customer: number;
  applies_to: AppliesTo;
  product_ids: string[];
  collection_ids: string[];
  starts_at: string;
  expires_at: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface UseDiscountsOptions {
  storefrontId: string | undefined;
  activeOnly?: boolean;
}

export const useDiscounts = ({ storefrontId, activeOnly = false }: UseDiscountsOptions) => {
  return useQuery({
    queryKey: ['discounts', storefrontId, activeOnly],
    queryFn: async () => {
      if (!storefrontId) return [];

      let query = supabase
        .from('discount_codes')
        .select('*')
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });

      if (activeOnly) {
        query = query.eq('is_active', true);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as DiscountCode[];
    },
    enabled: !!storefrontId,
  });
};

export const useDiscount = (discountId: string | undefined) => {
  return useQuery({
    queryKey: ['discount', discountId],
    queryFn: async () => {
      if (!discountId) return null;

      const { data, error } = await supabase
        .from('discount_codes')
        .select('*')
        .eq('id', discountId)
        .maybeSingle();

      if (error) throw error;
      return data as DiscountCode | null;
    },
    enabled: !!discountId,
  });
};

export const useCreateDiscount = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (discount: Omit<DiscountCode, 'id' | 'created_at' | 'updated_at' | 'current_uses'>) => {
      const { data, error } = await supabase
        .from('discount_codes')
        .insert(discount)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['discounts'] });
      toast({ title: 'Discount created', description: 'New discount code has been created.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useUpdateDiscount = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<DiscountCode> & { id: string }) => {
      const { data, error } = await supabase
        .from('discount_codes')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['discounts'] });
      queryClient.invalidateQueries({ queryKey: ['discount'] });
      toast({ title: 'Discount updated', description: 'Discount code has been updated.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useDeleteDiscount = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (discountId: string) => {
      const { error } = await supabase
        .from('discount_codes')
        .delete()
        .eq('id', discountId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['discounts'] });
      toast({ title: 'Discount deleted', description: 'Discount code has been removed.' });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useToggleDiscount = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { data, error } = await supabase
        .from('discount_codes')
        .update({ is_active })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['discounts'] });
      toast({ 
        title: data.is_active ? 'Discount activated' : 'Discount deactivated',
        description: `Discount code "${data.code}" is now ${data.is_active ? 'active' : 'inactive'}.`
      });
    },
    onError: (error) => {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    },
  });
};

export const useDiscountStats = (storefrontId: string | undefined) => {
  return useQuery({
    queryKey: ['discount-stats', storefrontId],
    queryFn: async () => {
      if (!storefrontId) return null;

      const { data, error } = await supabase
        .from('discount_codes')
        .select('id, is_active, current_uses, type, value, expires_at')
        .eq('storefront_id', storefrontId);

      if (error) throw error;

      const now = new Date();
      
      return {
        total: data.length,
        active: data.filter(d => d.is_active && (!d.expires_at || new Date(d.expires_at) > now)).length,
        expired: data.filter(d => d.expires_at && new Date(d.expires_at) <= now).length,
        totalRedemptions: data.reduce((sum, d) => sum + d.current_uses, 0),
      };
    },
    enabled: !!storefrontId,
  });
};
