import { useParams } from 'react-router-dom';
import { ProductForm } from '@/components/products/ProductForm';
import { useStorefront } from '@/hooks/useStorefront';
import { Loader2 } from 'lucide-react';

const ProductFormPage = () => {
  const { productId } = useParams();
  const { storefront, loading: isLoading } = useStorefront();
  const mode = productId ? 'edit' : 'create';

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!storefront?.id) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">No storefront found</p>
      </div>
    );
  }

  return (
    <ProductForm 
      storefrontId={storefront.id} 
      productId={productId} 
      mode={mode} 
    />
  );
};

export default ProductFormPage;
