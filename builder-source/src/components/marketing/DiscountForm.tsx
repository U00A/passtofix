import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCreateDiscount, useUpdateDiscount, type DiscountCode, type DiscountType, type AppliesTo } from '@/hooks/useDiscounts';

interface DiscountFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  discount?: DiscountCode | null;
  storefrontId: string;
}

export const DiscountForm = ({ open, onOpenChange, discount, storefrontId }: DiscountFormProps) => {
  const createDiscount = useCreateDiscount();
  const updateDiscount = useUpdateDiscount();
  const isEditing = !!discount;

  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage' as DiscountType,
    value: 0,
    min_purchase_amount: 0,
    max_uses: null as number | null,
    max_uses_per_customer: 1,
    applies_to: 'all' as AppliesTo,
    starts_at: new Date().toISOString().slice(0, 16),
    expires_at: '',
    is_active: true,
  });

  useEffect(() => {
    if (discount) {
      setFormData({
        code: discount.code,
        type: discount.type,
        value: discount.value,
        min_purchase_amount: discount.min_purchase_amount,
        max_uses: discount.max_uses,
        max_uses_per_customer: discount.max_uses_per_customer,
        applies_to: discount.applies_to,
        starts_at: discount.starts_at.slice(0, 16),
        expires_at: discount.expires_at ? discount.expires_at.slice(0, 16) : '',
        is_active: discount.is_active,
      });
    } else {
      setFormData({
        code: '',
        type: 'percentage',
        value: 0,
        min_purchase_amount: 0,
        max_uses: null,
        max_uses_per_customer: 1,
        applies_to: 'all',
        starts_at: new Date().toISOString().slice(0, 16),
        expires_at: '',
        is_active: true,
      });
    }
  }, [discount, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      ...formData,
      starts_at: new Date(formData.starts_at).toISOString(),
      expires_at: formData.expires_at ? new Date(formData.expires_at).toISOString() : null,
      product_ids: [],
      collection_ids: [],
    };

    if (isEditing && discount) {
      updateDiscount.mutate({
        id: discount.id,
        ...payload,
      }, {
        onSuccess: () => onOpenChange(false),
      });
    } else {
      createDiscount.mutate({
        storefront_id: storefrontId,
        ...payload,
      }, {
        onSuccess: () => onOpenChange(false),
      });
    }
  };

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData(prev => ({ ...prev, code }));
  };

  const isPending = createDiscount.isPending || updateDiscount.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Discount' : 'Create Discount Code'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code">Discount Code</Label>
            <div className="flex gap-2">
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                placeholder="SUMMER20"
                className="uppercase"
                required
              />
              <Button type="button" variant="outline" onClick={generateCode}>
                Generate
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Discount Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: DiscountType) => setFormData(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage</SelectItem>
                  <SelectItem value="fixed_amount">Fixed Amount</SelectItem>
                  <SelectItem value="free_shipping">Free Shipping</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.type !== 'free_shipping' && (
              <div className="space-y-2">
                <Label htmlFor="value">
                  Value {formData.type === 'percentage' ? '(%)' : '(DZD)'}
                </Label>
                <Input
                  id="value"
                  type="number"
                  min="0"
                  max={formData.type === 'percentage' ? 100 : undefined}
                  value={formData.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, value: Number(e.target.value) }))}
                  required
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="min_purchase">Minimum Purchase (DZD)</Label>
            <Input
              id="min_purchase"
              type="number"
              min="0"
              value={formData.min_purchase_amount}
              onChange={(e) => setFormData(prev => ({ ...prev, min_purchase_amount: Number(e.target.value) }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="max_uses">Max Uses (Total)</Label>
              <Input
                id="max_uses"
                type="number"
                min="0"
                value={formData.max_uses || ''}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  max_uses: e.target.value ? Number(e.target.value) : null 
                }))}
                placeholder="Unlimited"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max_per_customer">Max Uses Per Customer</Label>
              <Input
                id="max_per_customer"
                type="number"
                min="1"
                value={formData.max_uses_per_customer}
                onChange={(e) => setFormData(prev => ({ ...prev, max_uses_per_customer: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="starts_at">Start Date</Label>
              <Input
                id="starts_at"
                type="datetime-local"
                value={formData.starts_at}
                onChange={(e) => setFormData(prev => ({ ...prev, starts_at: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expires_at">End Date (Optional)</Label>
              <Input
                id="expires_at"
                type="datetime-local"
                value={formData.expires_at}
                onChange={(e) => setFormData(prev => ({ ...prev, expires_at: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="is_active">Active</Label>
              <p className="text-xs text-muted-foreground">Enable this discount code</p>
            </div>
            <Switch
              id="is_active"
              checked={formData.is_active}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Saving...' : isEditing ? 'Update Discount' : 'Create Discount'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
