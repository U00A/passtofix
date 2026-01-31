import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Save, Eye, Loader2, FileText, X } from 'lucide-react';
import { useProduct, useProducts } from '@/hooks/useProducts';
import { useCategories } from '@/hooks/useCategories';
import { useProductVariants, type VariantOption } from '@/hooks/useProductVariants';
import { ProductImageUploader, type ProductImage } from './ImageUploader';
import { PricingSection } from './PricingSection';
import { InventorySection } from './InventorySection';
import { VariantBuilder } from './VariantBuilder';
import { SpecsEditor } from './SpecsEditor';
import { SEOSection } from './SEOSection';
import type { Tables } from '@/integrations/supabase/types';

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  slug: z.string().min(1, 'URL slug is required'),
  description: z.string().optional(),
  shortDescription: z.string().optional(),
  regularPrice: z.number().min(0, 'Price must be positive'),
  salePrice: z.number().nullable(),
  costPrice: z.number().nullable(),
  sku: z.string().nullable(),
  barcode: z.string().nullable(),
  stockQuantity: z.number().nullable(),
  lowStockThreshold: z.number().nullable(),
  stockStatus: z.string(),
  categoryId: z.string().nullable(),
  brand: z.string().nullable(),
  tags: z.array(z.string()),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
  visibility: z.string(),
  seoTitle: z.string().nullable(),
  seoDescription: z.string().nullable(),
  seoKeywords: z.string().nullable(),
  weight: z.number().nullable(),
  dimensions: z.object({
    length: z.number().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
  }).nullable(),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  storefrontId: string;
  productId?: string;
  mode: 'create' | 'edit';
}

export const ProductForm = ({ storefrontId, productId, mode }: ProductFormProps) => {
  const navigate = useNavigate();
  const { data: product, isLoading: productLoading } = useProduct(productId);
  const { categories } = useCategories(storefrontId);
  const { createProduct, updateProduct } = useProducts(storefrontId);
  const { generateVariants } = useProductVariants(productId);

  const [images, setImages] = useState<ProductImage[]>([]);
  const [specifications, setSpecifications] = useState<Record<string, string>>({});
  const [variantOptions, setVariantOptions] = useState<VariantOption[]>([]);
  const [variants, setVariants] = useState<Partial<Tables<'product_variants'>>[]>([]);
  const [trackInventory, setTrackInventory] = useState(false);
  const [newTag, setNewTag] = useState('');

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      shortDescription: '',
      regularPrice: 0,
      salePrice: null,
      costPrice: null,
      sku: null,
      barcode: null,
      stockQuantity: 0,
      lowStockThreshold: 5,
      stockStatus: 'in_stock',
      categoryId: null,
      brand: null,
      tags: [],
      isFeatured: false,
      isPublished: false,
      visibility: 'visible',
      seoTitle: null,
      seoDescription: null,
      seoKeywords: null,
      weight: null,
      dimensions: null,
    },
  });

  const watchName = watch('name');
  const watchTags = watch('tags');
  const watchRegularPrice = watch('regularPrice');
  const watchSku = watch('sku');

  // Load product data when editing
  useEffect(() => {
    if (mode === 'edit' && product) {
      setValue('name', product.name);
      setValue('slug', product.slug);
      setValue('description', product.description || '');
      setValue('shortDescription', product.short_description || '');
      setValue('regularPrice', product.regular_price);
      setValue('salePrice', product.sale_price);
      setValue('costPrice', product.cost_price);
      setValue('sku', product.sku);
      setValue('barcode', product.barcode);
      setValue('stockQuantity', product.stock_quantity);
      setValue('lowStockThreshold', product.low_stock_threshold);
      setValue('stockStatus', product.stock_status);
      setValue('categoryId', product.category_id);
      setValue('brand', product.brand);
      setValue('tags', product.tags || []);
      setValue('isFeatured', product.is_featured || false);
      setValue('isPublished', product.is_published || false);
      setValue('visibility', product.visibility);
      setValue('seoTitle', product.seo_title);
      setValue('seoDescription', product.seo_description);
      setValue('seoKeywords', product.seo_keywords);
      setValue('weight', product.weight);
      setValue('dimensions', product.dimensions as ProductFormData['dimensions']);

      // Load images
      if (product.images && Array.isArray(product.images)) {
        setImages(product.images as unknown as ProductImage[]);
      }

      // Load specifications
      if (product.specifications && typeof product.specifications === 'object') {
        setSpecifications(product.specifications as unknown as Record<string, string>);
      }

      // Load variants
      if (product.product_variants) {
        setVariants(product.product_variants);
      }

      setTrackInventory(product.stock_quantity !== null);
    }
  }, [mode, product, setValue]);

  // Auto-generate slug from name
  useEffect(() => {
    if (mode === 'create' && watchName) {
      const slug = watchName
        .toLowerCase()
        .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setValue('slug', slug);
    }
  }, [watchName, mode, setValue]);

  const addTag = () => {
    if (newTag.trim() && !watchTags.includes(newTag.trim())) {
      setValue('tags', [...watchTags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setValue('tags', watchTags.filter((tag) => tag !== tagToRemove));
  };

  const handleGenerateVariants = () => {
    generateVariants.mutate({
      options: variantOptions,
      basePrice: watchRegularPrice,
      baseSku: watchSku || 'SKU',
    });
  };

  const onSubmit = async (data: ProductFormData) => {
    const productData = {
      storefront_id: storefrontId,
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      short_description: data.shortDescription || null,
      regular_price: data.regularPrice,
      sale_price: data.salePrice,
      cost_price: data.costPrice,
      sku: data.sku,
      barcode: data.barcode,
      stock_quantity: trackInventory ? data.stockQuantity : null,
      low_stock_threshold: data.lowStockThreshold,
      stock_status: data.stockStatus,
      category_id: data.categoryId,
      brand: data.brand,
      tags: data.tags,
      is_featured: data.isFeatured,
      is_published: data.isPublished,
      visibility: data.visibility,
      seo_title: data.seoTitle,
      seo_description: data.seoDescription,
      seo_keywords: data.seoKeywords,
      weight: data.weight,
      dimensions: data.dimensions ? JSON.parse(JSON.stringify(data.dimensions)) : null,
      images: JSON.parse(JSON.stringify(images)),
      specifications: JSON.parse(JSON.stringify(specifications)),
    };

    if (mode === 'edit' && productId) {
      await updateProduct.mutateAsync({ id: productId, ...productData });
    } else {
      await createProduct.mutateAsync(productData);
    }

    navigate('/admin/products');
  };

  if (mode === 'edit' && productLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate('/admin/products')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {mode === 'create' ? 'Add Product' : 'Edit Product'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {mode === 'create' ? 'Create a new product for your store' : 'Update product details'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {mode === 'create' ? 'Create Product' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="general" className="space-y-6">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="variants">Variants</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-6">
              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name *</Label>
                    <Input
                      id="name"
                      {...register('name')}
                      placeholder="Enter product name"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="shortDescription">Short Description</Label>
                    <Input
                      id="shortDescription"
                      {...register('shortDescription')}
                      placeholder="Brief summary (shown in product cards)"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Full Description</Label>
                    <Textarea
                      id="description"
                      {...register('description')}
                      placeholder="Detailed product description..."
                      rows={6}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Images */}
              <Card>
                <CardContent className="pt-6">
                  <ProductImageUploader
                    storefrontId={storefrontId}
                    images={images}
                    onChange={setImages}
                  />
                </CardContent>
              </Card>

              {/* Pricing */}
              <Controller
                name="regularPrice"
                control={control}
                render={({ field: regularPriceField }) => (
                  <Controller
                    name="salePrice"
                    control={control}
                    render={({ field: salePriceField }) => (
                      <Controller
                        name="costPrice"
                        control={control}
                        render={({ field: costPriceField }) => (
                          <PricingSection
                            regularPrice={regularPriceField.value}
                            salePrice={salePriceField.value}
                            costPrice={costPriceField.value}
                            onChange={(values) => {
                              if (values.regularPrice !== undefined) {
                                regularPriceField.onChange(values.regularPrice);
                              }
                              if (values.salePrice !== undefined) {
                                salePriceField.onChange(values.salePrice);
                              }
                              if (values.costPrice !== undefined) {
                                costPriceField.onChange(values.costPrice);
                              }
                            }}
                          />
                        )}
                      />
                    )}
                  />
                )}
              />

              {/* Specifications */}
              <SpecsEditor
                specifications={specifications}
                onChange={setSpecifications}
              />
            </TabsContent>

            <TabsContent value="inventory">
              <Controller
                name="sku"
                control={control}
                render={({ field: skuField }) => (
                  <Controller
                    name="barcode"
                    control={control}
                    render={({ field: barcodeField }) => (
                      <Controller
                        name="stockQuantity"
                        control={control}
                        render={({ field: stockQtyField }) => (
                          <Controller
                            name="lowStockThreshold"
                            control={control}
                            render={({ field: lowStockField }) => (
                              <Controller
                                name="stockStatus"
                                control={control}
                                render={({ field: stockStatusField }) => (
                                  <InventorySection
                                    sku={skuField.value}
                                    barcode={barcodeField.value}
                                    stockQuantity={stockQtyField.value}
                                    lowStockThreshold={lowStockField.value}
                                    stockStatus={stockStatusField.value}
                                    trackInventory={trackInventory}
                                    onChange={(values) => {
                                      if (values.sku !== undefined) skuField.onChange(values.sku);
                                      if (values.barcode !== undefined) barcodeField.onChange(values.barcode);
                                      if (values.stockQuantity !== undefined) stockQtyField.onChange(values.stockQuantity);
                                      if (values.lowStockThreshold !== undefined) lowStockField.onChange(values.lowStockThreshold);
                                      if (values.stockStatus !== undefined) stockStatusField.onChange(values.stockStatus);
                                      if (values.trackInventory !== undefined) setTrackInventory(values.trackInventory);
                                    }}
                                  />
                                )}
                              />
                            )}
                          />
                        )}
                      />
                    )}
                  />
                )}
              />
            </TabsContent>

            <TabsContent value="variants">
              <VariantBuilder
                options={variantOptions}
                variants={variants as Tables<'product_variants'>[]}
                basePrice={watchRegularPrice}
                baseSku={watchSku || ''}
                onOptionsChange={setVariantOptions}
                onVariantsChange={setVariants}
                onGenerateVariants={handleGenerateVariants}
              />
            </TabsContent>

            <TabsContent value="seo">
              <Controller
                name="seoTitle"
                control={control}
                render={({ field: seoTitleField }) => (
                  <Controller
                    name="seoDescription"
                    control={control}
                    render={({ field: seoDescField }) => (
                      <Controller
                        name="seoKeywords"
                        control={control}
                        render={({ field: seoKeywordsField }) => (
                          <Controller
                            name="slug"
                            control={control}
                            render={({ field: slugField }) => (
                              <SEOSection
                                seoTitle={seoTitleField.value}
                                seoDescription={seoDescField.value}
                                seoKeywords={seoKeywordsField.value}
                                slug={slugField.value}
                                productName={watchName}
                                onChange={(values) => {
                                  if (values.seoTitle !== undefined) seoTitleField.onChange(values.seoTitle);
                                  if (values.seoDescription !== undefined) seoDescField.onChange(values.seoDescription);
                                  if (values.seoKeywords !== undefined) seoKeywordsField.onChange(values.seoKeywords);
                                  if (values.slug !== undefined) slugField.onChange(values.slug);
                                }}
                              />
                            )}
                          />
                        )}
                      />
                    )}
                  />
                )}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Controller
                name="isPublished"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Published</Label>
                      <p className="text-sm text-muted-foreground">
                        Make visible to customers
                      </p>
                    </div>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </div>
                )}
              />

              <Controller
                name="isFeatured"
                control={control}
                render={({ field }) => (
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Featured</Label>
                      <p className="text-sm text-muted-foreground">
                        Show in featured sections
                      </p>
                    </div>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </div>
                )}
              />

              <div className="space-y-2">
                <Label>Visibility</Label>
                <Controller
                  name="visibility"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="visible">Visible</SelectItem>
                        <SelectItem value="hidden">Hidden</SelectItem>
                        <SelectItem value="password">Password Protected</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Organization */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Organization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Controller
                  name="categoryId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value || ''}
                      onValueChange={(val) => field.onChange(val || null)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">None</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Input
                  id="brand"
                  {...register('brand')}
                  placeholder="e.g., Nike, Apple"
                />
              </div>

              <div className="space-y-2">
                <Label>Tags</Label>
                <div className="flex gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    placeholder="Add tag"
                  />
                  <Button type="button" variant="outline" onClick={addTag}>
                    Add
                  </Button>
                </div>
                {watchTags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {watchTags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="gap-1">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:bg-muted rounded-full"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
};
