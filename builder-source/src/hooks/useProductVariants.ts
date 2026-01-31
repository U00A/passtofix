import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';
import { toast } from 'sonner';

export type ProductVariant = Tables<'product_variants'>;
export type ProductVariantInsert = TablesInsert<'product_variants'>;
export type ProductVariantUpdate = TablesUpdate<'product_variants'>;

export interface VariantOption {
  name: string; // e.g., "Color", "Size"
  values: string[]; // e.g., ["Red", "Blue", "Green"]
}

// Generate all combinations of variant options
export const generateVariantCombinations = (
  options: VariantOption[]
): Record<string, string>[] => {
  if (options.length === 0) return [];

  const combinations: Record<string, string>[] = [];

  const generateCombos = (
    current: Record<string, string>,
    optionIndex: number
  ) => {
    if (optionIndex === options.length) {
      combinations.push({ ...current });
      return;
    }

    const option = options[optionIndex];
    for (const value of option.values) {
      current[option.name] = value;
      generateCombos(current, optionIndex + 1);
    }
  };

  generateCombos({}, 0);
  return combinations;
};

// Generate SKU from option values
export const generateVariantSku = (
  baseSku: string,
  optionValues: Record<string, string>
): string => {
  const suffix = Object.values(optionValues)
    .map(v => v.substring(0, 3).toUpperCase())
    .join('-');
  return `${baseSku}-${suffix}`;
};

export const useProductVariants = (productId?: string) => {
  const queryClient = useQueryClient();

  const createVariant = useMutation({
    mutationFn: async (variant: ProductVariantInsert) => {
      const { data, error } = await supabase
        .from('product_variants')
        .insert(variant)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success('Variant created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create variant: ${error.message}`);
    },
  });

  const createVariants = useMutation({
    mutationFn: async (variants: ProductVariantInsert[]) => {
      const { data, error } = await supabase
        .from('product_variants')
        .insert(variants)
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success('Variants created successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to create variants: ${error.message}`);
    },
  });

  const updateVariant = useMutation({
    mutationFn: async ({ id, ...updates }: ProductVariantUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('product_variants')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success('Variant updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update variant: ${error.message}`);
    },
  });

  const deleteVariant = useMutation({
    mutationFn: async (variantId: string) => {
      const { error } = await supabase
        .from('product_variants')
        .delete()
        .eq('id', variantId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success('Variant deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete variant: ${error.message}`);
    },
  });

  const deleteAllVariants = useMutation({
    mutationFn: async () => {
      if (!productId) throw new Error('Product ID is required');
      
      const { error } = await supabase
        .from('product_variants')
        .delete()
        .eq('product_id', productId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success('All variants deleted');
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete variants: ${error.message}`);
    },
  });

  // Generate variants from options
  const generateVariants = useMutation({
    mutationFn: async ({
      options,
      basePrice,
      baseSku,
    }: {
      options: VariantOption[];
      basePrice: number;
      baseSku: string;
    }) => {
      if (!productId) throw new Error('Product ID is required');

      // Delete existing variants first
      await supabase
        .from('product_variants')
        .delete()
        .eq('product_id', productId);

      // Generate new variants
      const combinations = generateVariantCombinations(options);
      const variants: ProductVariantInsert[] = combinations.map((optionValues, index) => ({
        product_id: productId,
        option_values: optionValues,
        sku: generateVariantSku(baseSku, optionValues),
        price: basePrice,
        stock_quantity: 0,
        is_default: index === 0,
      }));

      if (variants.length > 0) {
        const { data, error } = await supabase
          .from('product_variants')
          .insert(variants)
          .select();
        if (error) throw error;
        return data;
      }

      return [];
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      toast.success(`${data?.length ?? 0} variants generated`);
    },
    onError: (error: Error) => {
      toast.error(`Failed to generate variants: ${error.message}`);
    },
  });

  return {
    createVariant,
    createVariants,
    updateVariant,
    deleteVariant,
    deleteAllVariants,
    generateVariants,
  };
};
