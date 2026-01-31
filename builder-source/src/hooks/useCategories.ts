import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';
import { toast } from 'sonner';

export type Category = Tables<'product_categories'>;
export type CategoryInsert = TablesInsert<'product_categories'>;
export type CategoryUpdate = TablesUpdate<'product_categories'>;

export interface CategoryWithChildren extends Category {
  children?: CategoryWithChildren[];
}

const buildCategoryTree = (categories: Category[]): CategoryWithChildren[] => {
  const categoryMap = new Map<string, CategoryWithChildren>();
  const rootCategories: CategoryWithChildren[] = [];

  // First pass: create all category nodes
  categories.forEach(cat => {
    categoryMap.set(cat.id, { ...cat, children: [] });
  });

  // Second pass: build the tree
  categories.forEach(cat => {
    const categoryNode = categoryMap.get(cat.id)!;
    if (cat.parent_id && categoryMap.has(cat.parent_id)) {
      categoryMap.get(cat.parent_id)!.children!.push(categoryNode);
    } else {
      rootCategories.push(categoryNode);
    }
  });

  // Sort by sort_order
  const sortCategories = (cats: CategoryWithChildren[]): CategoryWithChildren[] => {
    return cats
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map(cat => ({
        ...cat,
        children: cat.children ? sortCategories(cat.children) : [],
      }));
  };

  return sortCategories(rootCategories);
};

export const useCategories = (storefrontId?: string) => {
  const queryClient = useQueryClient();

  const categoriesQuery = useQuery({
    queryKey: ['categories', storefrontId],
    queryFn: async () => {
      if (!storefrontId) return [];

      const { data, error } = await supabase
        .from('product_categories')
        .select('*')
        .eq('storefront_id', storefrontId)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      return data;
    },
    enabled: !!storefrontId,
  });

  const categoryTree = categoriesQuery.data 
    ? buildCategoryTree(categoriesQuery.data) 
    : [];

  const createCategory = useMutation({
    mutationFn: async (category: CategoryInsert) => {
      const { data, error } = await supabase
        .from('product_categories')
        .insert(category)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', storefrontId] });
      toast.success('Category created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create category: ${error.message}`);
    },
  });

  const updateCategory = useMutation({
    mutationFn: async ({ id, ...updates }: CategoryUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('product_categories')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', storefrontId] });
      toast.success('Category updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update category: ${error.message}`);
    },
  });

  const deleteCategory = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('product_categories')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', storefrontId] });
      toast.success('Category deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete category: ${error.message}`);
    },
  });

  const reorderCategories = useMutation({
    mutationFn: async (orderedIds: { id: string; sort_order: number }[]) => {
      const updates = orderedIds.map(({ id, sort_order }) =>
        supabase
          .from('product_categories')
          .update({ sort_order })
          .eq('id', id)
      );
      await Promise.all(updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', storefrontId] });
    },
    onError: (error: Error) => {
      toast.error(`Failed to reorder categories: ${error.message}`);
    },
  });

  return {
    categories: categoriesQuery.data ?? [],
    categoryTree,
    isLoading: categoriesQuery.isLoading,
    error: categoriesQuery.error,
    createCategory,
    updateCategory,
    deleteCategory,
    reorderCategories,
    refetch: categoriesQuery.refetch,
  };
};
