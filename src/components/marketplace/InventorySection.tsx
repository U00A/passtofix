"use client";

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Package, AlertTriangle, Lock, Crown } from 'lucide-react';
import Link from 'next/link';

interface InventorySectionProps {
  sku: string | null;
  barcode: string | null;
  stockQuantity: number | null;
  lowStockThreshold: number | null;
  stockStatus: string;
  trackInventory: boolean;
  userTier?: 'FREE' | 'PRO' | 'EXPERT' | 'BUSINESS';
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
  userTier = 'FREE',
  onChange,
}: InventorySectionProps) => {
  const isBusinessTier = userTier === 'BUSINESS';
  
  const isLowStock = stockQuantity !== null && 
    lowStockThreshold !== null && 
    stockQuantity <= lowStockThreshold && 
    stockQuantity > 0;

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-card-foreground">
          <Package className="h-5 w-5 text-primary" />
          Inventory Management
          {!isBusinessTier && (
            <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-1 rounded-full">
              <Crown size={12} />
              Business
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic SKU/Barcode - Available to all */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="sku" className="text-muted-foreground">SKU (Stock Keeping Unit)</Label>
            <Input
              id="sku"
              value={sku ?? ''}
              onChange={(e) => onChange({ sku: e.target.value || null })}
              placeholder="e.g., PROD-001"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:border-primary/50"
            />
            <p className="text-xs text-muted-foreground">
              Unique identifier for inventory tracking
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="barcode" className="text-muted-foreground">Barcode (ISBN, UPC, GTIN)</Label>
            <Input
              id="barcode"
              value={barcode ?? ''}
              onChange={(e) => onChange({ barcode: e.target.value || null })}
              placeholder="e.g., 1234567890123"
              className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:border-primary/50"
            />
          </div>
        </div>

        {/* Track Inventory Toggle - Business only */}
        {isBusinessTier ? (
          <>
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
              <div className="space-y-0.5">
                <Label htmlFor="trackInventory" className="text-base font-medium text-foreground">
                  Track Inventory
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enable strict stock quantity tracking for this product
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
                  <Label htmlFor="stockQuantity" className="text-muted-foreground">Stock Quantity</Label>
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
                    className="bg-background border-input text-foreground focus:border-primary/50"
                  />
                  {isLowStock && (
                    <div className="flex items-center gap-1 text-amber-500 text-sm">
                      <AlertTriangle className="h-4 w-4" />
                      Low stock warning
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lowStockThreshold" className="text-muted-foreground">Low Stock Alert At</Label>
                  <Input
                    id="lowStockThreshold"
                    type="number"
                    min={0}
                    value={lowStockThreshold ?? 5}
                    onChange={(e) => onChange({ 
                      lowStockThreshold: parseInt(e.target.value) || 5 
                    })}
                    className="bg-background border-input text-foreground focus:border-primary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground">Current Status</Label>
                  <div className="h-10 px-3 flex items-center rounded-md bg-background border border-input text-sm">
                    {stockQuantity === 0 ? (
                      <span className="text-red-500 font-medium flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"/> Out of Stock</span>
                    ) : isLowStock ? (
                      <span className="text-amber-500 font-medium flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"/> Low Stock</span>
                    ) : (
                      <span className="text-green-500 font-medium flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"/> In Stock</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="stockStatus" className="text-muted-foreground">Availability Status</Label>
                <Select
                  value={stockStatus}
                  onValueChange={(value) => onChange({ stockStatus: value })}
                >
                  <SelectTrigger className="bg-background border-input text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in_stock">In Stock</SelectItem>
                    <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                    <SelectItem value="pre_order">Pre-order</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Manually display availability on the product page
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Locked state for non-Business users */}
            <div className="relative">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border opacity-60">
                <div className="space-y-0.5">
                  <Label className="text-base font-medium text-foreground flex items-center gap-2">
                    <Lock size={14} />
                    Track Inventory
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Enable strict stock quantity tracking for this product
                  </p>
                </div>
                <Switch disabled checked={false} />
              </div>
            </div>

            {/* Simple availability selector for non-Business */}
            <div className="space-y-2">
              <Label htmlFor="stockStatus" className="text-muted-foreground">Availability Status</Label>
              <Select
                value={stockStatus}
                onValueChange={(value) => onChange({ stockStatus: value })}
              >
                <SelectTrigger className="bg-background border-input text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="in_stock">In Stock</SelectItem>
                  <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                  <SelectItem value="pre_order">Pre-order</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Manually display availability on the product page
              </p>
            </div>

            {/* Upgrade prompt */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/20">
                  <Crown size={18} className="text-amber-600 dark:text-amber-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground mb-1">
                    Unlock Advanced Inventory Management
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">
                    Track stock quantities, get low-stock alerts, bulk upload products, and more with the Business tier.
                  </p>
                  <Link 
                    href="/pricing" 
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                  >
                    Upgrade to Business
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
