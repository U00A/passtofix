import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';
import { toast } from 'sonner';

export type Collection = Tables<'product_collections'>;
export type CollectionInsert = TablesInsert<'product_collections'>;
export type CollectionUpdate = TablesUpdate<'product_collections'>;
export type CollectionItem = Tables<'product_collection_items'>;

export interface CollectionRule {
  field: 'tag' | 'category' | 'price' | 'stock_status' | 'vendor';
  operator: 'equals' | 'not_equals' | 'contains' | 'greater_than' | 'less_than';
  value: string | number;
}

export const useCollections = (storefrontId?: string) => {
  const queryClient = useQueryClient();

  const collectionsQuery = useQuery({
    queryKey: ['collections', storefrontId],
    queryFn: async () => {
      if (!storefrontId) return [];

      const { data, error } = await supabase
        .from('product_collections')
        .select('*')
        .eq('storefront_id', storefrontId)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
    enabled: !!storefrontId,
  });

  const createCollection = useMutation({
    mutationFn: async (collection: CollectionInsert) => {
      const { data, error } = await supabase
        .from('product_collections')
        .insert(collection)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections', storefrontId] });
      toast.success('Collection created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create collection: ${error.message}`);
    },
  });

  const updateCollection = useMutation({
    mutationFn: async ({ id, ...updates }: CollectionUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('product_collections')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections', storefrontId] });
      toast.success('Collection updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update collection: ${error.message}`);
    },
  });

  const deleteCollection = useMutation({
    mutationFn: async (id: string) => {
      // First delete collection items
      await supabase
        .from('product_collection_items')
        .delete()
        .eq('collection_id', id);

      // Then delete collection
      const { error } = await supabase
        .from('product_collections')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections', storefrontId] });
      toast.success('Collection deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete collection: ${error.message}`);
    },
  });

  return {
    collections: collectionsQuery.data ?? [],
    isLoading: collectionsQuery.isLoading,
    error: collectionsQuery.error,
    createCollection,
    updateCollection,
    deleteCollection,
    refetch: collectionsQuery.refetch,
  };
};

export const useCollection = (collectionId?: string) => {
  const queryClient = useQueryClient();

  const collectionQuery = useQuery({
    queryKey: ['collection', collectionId],
    queryFn: async () => {
      if (!collectionId) return null;

      const { data, error } = await supabase
        .from('product_collections')
        .select('*')
        .eq('id', collectionId)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!collectionId,
  });

  const collectionItemsQuery = useQuery({
    queryKey: ['collection-items', collectionId],
    queryFn: async () => {
      if (!collectionId) return [];

      const { data, error } = await supabase
        .from('product_collection_items')
        .select('*, products(*)')
        .eq('collection_id', collectionId)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
    enabled: !!collectionId,
  });

  const addProducts = useMutation({
    mutationFn: async (productIds: string[]) => {
      if (!collectionId) throw new Error('Collection ID is required');

      const items = productIds.map((productId, index) => ({
        collection_id: collectionId,
        product_id: productId,
        sort_order: index,
      }));

      const { error } = await supabase
        .from('product_collection_items')
        .insert(items);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collection-items', collectionId] });
      toast.success('Products added to collection');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add products: ${error.message}`);
    },
  });

  const removeProduct = useMutation({
    mutationFn: async (productId: string) => {
      if (!collectionId) throw new Error('Collection ID is required');

      const { error } = await supabase
        .from('product_collection_items')
        .delete()
        .eq('collection_id', collectionId)
        .eq('product_id', productId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collection-items', collectionId] });
      toast.success('Product removed from collection');
    },
    onError: (error: Error) => {
      toast.error(`Failed to remove product: ${error.message}`);
    },
  });

  return {
    collection: collectionQuery.data,
    items: collectionItemsQuery.data ?? [],
    isLoading: collectionQuery.isLoading || collectionItemsQuery.isLoading,
    addProducts,
    removeProduct,
  };
};
