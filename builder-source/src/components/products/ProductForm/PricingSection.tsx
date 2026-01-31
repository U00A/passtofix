import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

interface PricingSectionProps {
  regularPrice: number;
  salePrice: number | null;
  costPrice: number | null;
  currency?: string;
  onChange: (values: {
    regularPrice?: number;
    salePrice?: number | null;
    costPrice?: number | null;
  }) => void;
}

export const PricingSection = ({
  regularPrice,
  salePrice,
  costPrice,
  currency = 'DZD',
  onChange,
}: PricingSectionProps) => {
  const hasSale = salePrice !== null && salePrice > 0;
  const profit = regularPrice - (costPrice ?? 0);
  const margin = costPrice && costPrice > 0 
    ? ((regularPrice - costPrice) / regularPrice * 100).toFixed(1) 
    : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <DollarSign className="h-5 w-5" />
          Pricing
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="regularPrice">Regular Price *</Label>
            <div className="relative">
              <Input
                id="regularPrice"
                type="number"
                min={0}
                step={0.01}
                value={regularPrice}
                onChange={(e) => onChange({ regularPrice: parseFloat(e.target.value) || 0 })}
                className="pl-12"
                placeholder="0.00"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                {currency}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="salePrice">Sale Price</Label>
              <div className="flex items-center gap-2">
                <Label htmlFor="onSale" className="text-sm font-normal">
                  On Sale
                </Label>
                <Switch
                  id="onSale"
                  checked={hasSale}
                  onCheckedChange={(checked) => 
                    onChange({ salePrice: checked ? regularPrice * 0.9 : null })
                  }
                />
              </div>
            </div>
            <div className="relative">
              <Input
                id="salePrice"
                type="number"
                min={0}
                step={0.01}
                value={salePrice ?? ''}
                onChange={(e) => onChange({ 
                  salePrice: e.target.value ? parseFloat(e.target.value) : null 
                })}
                className="pl-12"
                placeholder="0.00"
                disabled={!hasSale}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                {currency}
              </span>
            </div>
            {hasSale && salePrice && salePrice < regularPrice && (
              <p className="text-sm text-green-600">
                {((1 - salePrice / regularPrice) * 100).toFixed(0)}% discount
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 border-t">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="costPrice">Cost Price (optional)</Label>
              <div className="relative">
                <Input
                  id="costPrice"
                  type="number"
                  min={0}
                  step={0.01}
                  value={costPrice ?? ''}
                  onChange={(e) => onChange({ 
                    costPrice: e.target.value ? parseFloat(e.target.value) : null 
                  })}
                  className="pl-12"
                  placeholder="0.00"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  {currency}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                For profit tracking only, not shown to customers
              </p>
            </div>

            {costPrice !== null && costPrice > 0 && (
              <>
                <div className="space-y-2">
                  <Label>Profit</Label>
                  <div className="h-10 px-3 flex items-center rounded-md bg-muted text-sm font-medium">
                    {currency} {profit.toFixed(2)}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Margin</Label>
                  <div className="h-10 px-3 flex items-center rounded-md bg-muted text-sm font-medium">
                    {margin}%
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
