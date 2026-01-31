import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Package, AlertTriangle } from 'lucide-react';

interface InventorySectionProps {
  sku: string | null;
  barcode: string | null;
  stockQuantity: number | null;
  lowStockThreshold: number | null;
  stockStatus: string;
  trackInventory: boolean;
  onChange: (values: {
    sku?: string | null;
    barcode?: string | null;
    stockQuantity?: number | null;
    lowStockThreshold?: number | null;
    stockStatus?: string;
    trackInventory?: boolean;
  }) => void;
}

export const InventorySection = ({
  sku,
  barcode,
  stockQuantity,
  lowStockThreshold,
  stockStatus,
  trackInventory,
  onChange,
}: InventorySectionProps) => {
  const isLowStock = stockQuantity !== null && 
    lowStockThreshold !== null && 
    stockQuantity <= lowStockThreshold && 
    stockQuantity > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Package className="h-5 w-5" />
          Inventory
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="sku">SKU (Stock Keeping Unit)</Label>
            <Input
              id="sku"
              value={sku ?? ''}
              onChange={(e) => onChange({ sku: e.target.value || null })}
              placeholder="e.g., PROD-001"
            />
            <p className="text-xs text-muted-foreground">
              Unique identifier for inventory tracking
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="barcode">Barcode (ISBN, UPC, GTIN, etc.)</Label>
            <Input
              id="barcode"
              value={barcode ?? ''}
              onChange={(e) => onChange({ barcode: e.target.value || null })}
              placeholder="e.g., 1234567890123"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
          <div className="space-y-0.5">
            <Label htmlFor="trackInventory" className="text-base font-medium">
              Track Inventory
            </Label>
            <p className="text-sm text-muted-foreground">
              Enable stock quantity tracking for this product
            </p>
          </div>
          <Switch
            id="trackInventory"
            checked={trackInventory}
            onCheckedChange={(checked) => onChange({ 
              trackInventory: checked,
              stockStatus: checked ? 'in_stock' : 'in_stock',
            })}
          />
        </div>

        {trackInventory ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stockQuantity">Stock Quantity</Label>
              <Input
                id="stockQuantity"
                type="number"
                min={0}
                value={stockQuantity ?? 0}
                onChange={(e) => {
                  const qty = parseInt(e.target.value) || 0;
                  onChange({ 
                    stockQuantity: qty,
                    stockStatus: qty === 0 ? 'out_of_stock' : 'in_stock',
                  });
                }}
              />
              {isLowStock && (
                <div className="flex items-center gap-1 text-amber-600 text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  Low stock warning
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
              <Input
                id="lowStockThreshold"
                type="number"
                min={0}
                value={lowStockThreshold ?? 5}
                onChange={(e) => onChange({ 
                  lowStockThreshold: parseInt(e.target.value) || 5 
                })}
              />
              <p className="text-xs text-muted-foreground">
                Get notified when stock falls below
              </p>
            </div>

            <div className="space-y-2">
              <Label>Stock Status</Label>
              <div className="h-10 px-3 flex items-center rounded-md bg-muted text-sm">
                {stockQuantity === 0 ? (
                  <span className="text-destructive font-medium">Out of Stock</span>
                ) : isLowStock ? (
                  <span className="text-amber-600 font-medium">Low Stock</span>
                ) : (
                  <span className="text-green-600 font-medium">In Stock</span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="stockStatus">Stock Status</Label>
            <Select
              value={stockStatus}
              onValueChange={(value) => onChange({ stockStatus: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="in_stock">In Stock</SelectItem>
                <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                <SelectItem value="pre_order">Pre-order</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Manually set stock availability
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
