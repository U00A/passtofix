import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';
import { toast } from 'sonner';

export type Product = Tables<'products'>;
export type ProductInsert = TablesInsert<'products'>;
export type ProductUpdate = TablesUpdate<'products'>;

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  status?: 'all' | 'published' | 'draft' | 'out_of_stock';
  featured?: boolean;
}

export const useProducts = (storefrontId?: string) => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<ProductFilters>({});

  const productsQuery = useQuery({
    queryKey: ['products', storefrontId, filters],
    queryFn: async () => {
      if (!storefrontId) return [];

      let query = supabase
        .from('products')
        .select('*, product_categories(id, name, slug)')
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });

      if (filters.search) {
        query = query.or(`name.ilike.%${filters.search}%,sku.ilike.%${filters.search}%`);
      }

      if (filters.categoryId) {
        query = query.eq('category_id', filters.categoryId);
      }

      if (filters.status === 'published') {
        query = query.eq('is_published', true);
      } else if (filters.status === 'draft') {
        query = query.eq('is_published', false);
      } else if (filters.status === 'out_of_stock') {
        query = query.eq('stock_status', 'out_of_stock');
      }

      if (filters.featured) {
        query = query.eq('is_featured', true);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    enabled: !!storefrontId,
  });

  const createProduct = useMutation({
    mutationFn: async (product: ProductInsert) => {
      const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storefrontId] });
      toast.success('Product created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create product: ${error.message}`);
    },
  });

  const updateProduct = useMutation({
    mutationFn: async ({ id, ...updates }: ProductUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storefrontId] });
      toast.success('Product updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update product: ${error.message}`);
    },
  });

  const deleteProduct = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storefrontId] });
      toast.success('Product deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete product: ${error.message}`);
    },
  });

  const bulkDelete = useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase
        .from('products')
        .delete()
        .in('id', ids);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storefrontId] });
      toast.success('Products deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete products: ${error.message}`);
    },
  });

  const bulkPublish = useMutation({
    mutationFn: async ({ ids, publish }: { ids: string[]; publish: boolean }) => {
      const { error } = await supabase
        .from('products')
        .update({ is_published: publish })
        .in('id', ids);
      if (error) throw error;
    },
    onSuccess: (_, { publish }) => {
      queryClient.invalidateQueries({ queryKey: ['products', storefrontId] });
      toast.success(`Products ${publish ? 'published' : 'unpublished'} successfully`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to update products: ${error.message}`);
    },
  });

  return {
    products: productsQuery.data ?? [],
    isLoading: productsQuery.isLoading,
    error: productsQuery.error,
    filters,
    setFilters,
    createProduct,
    updateProduct,
    deleteProduct,
    bulkDelete,
    bulkPublish,
    refetch: productsQuery.refetch,
  };
};

export const useProduct = (productId?: string) => {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!productId) return null;

      const { data, error } = await supabase
        .from('products')
        .select('*, product_categories(id, name, slug), product_variants(*)')
        .eq('id', productId)
        .maybeSingle();
      
      if (error) throw error;
      return data;
    },
    enabled: !!productId,
  });
};
