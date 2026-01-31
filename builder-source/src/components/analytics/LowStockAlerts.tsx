import { Link } from 'react-router-dom';
import { AlertTriangle, Package, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface LowStockProduct {
  id: string;
  name: string;
  sku: string | null;
  stock_quantity: number | null;
  low_stock_threshold: number | null;
  images: Array<{ url: string }> | null;
}

interface LowStockAlertsProps {
  products: LowStockProduct[];
}

export const LowStockAlerts = ({ products }: LowStockAlertsProps) => {
  const lowStockProducts = products.filter(p => {
    const threshold = p.low_stock_threshold ?? 5;
    const qty = p.stock_quantity ?? 0;
    return qty <= threshold && qty > 0;
  });

  const outOfStockProducts = products.filter(p => 
    p.stock_quantity === 0 || p.stock_quantity === null
  );

  const criticalProducts = [...outOfStockProducts, ...lowStockProducts].slice(0, 10);

  if (criticalProducts.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Package className="h-4 w-4" />
            Inventory Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 text-green-600">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium">All products in stock</p>
              <p className="text-sm text-muted-foreground">No inventory alerts</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Inventory Alerts
          </CardTitle>
          <Badge variant="secondary" className="bg-amber-100 text-amber-800">
            {criticalProducts.length} items
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px] -mx-2 px-2">
          <div className="space-y-3">
            {criticalProducts.map(product => {
              const isOutOfStock = (product.stock_quantity ?? 0) === 0;
              const images = product.images as Array<{ url: string }> | null;

              return (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-muted overflow-hidden flex-shrink-0">
                    {images?.[0]?.url ? (
                      <img
                        src={images[0].url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    {product.sku && (
                      <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={isOutOfStock ? 'destructive' : 'secondary'}
                      className={!isOutOfStock ? 'bg-amber-100 text-amber-800' : ''}
                    >
                      {isOutOfStock ? 'Out of stock' : `${product.stock_quantity} left`}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                      <Link to={`/admin/products/${product.id}`}>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
