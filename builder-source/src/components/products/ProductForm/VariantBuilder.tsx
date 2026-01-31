import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Layers, Plus, X, Shuffle, Trash2 } from 'lucide-react';
import { generateVariantCombinations, type VariantOption } from '@/hooks/useProductVariants';
import type { Tables } from '@/integrations/supabase/types';

type ProductVariant = Tables<'product_variants'>;

interface VariantBuilderProps {
  options: VariantOption[];
  variants: ProductVariant[];
  basePrice: number;
  baseSku: string;
  currency?: string;
  onOptionsChange: (options: VariantOption[]) => void;
  onVariantsChange: (variants: Partial<ProductVariant>[]) => void;
  onGenerateVariants: () => void;
}

export const VariantBuilder = ({
  options,
  variants,
  basePrice,
  baseSku,
  currency = 'DZD',
  onOptionsChange,
  onVariantsChange,
  onGenerateVariants,
}: VariantBuilderProps) => {
  const [newOptionName, setNewOptionName] = useState('');
  const [newValueInputs, setNewValueInputs] = useState<Record<number, string>>({});

  const addOption = () => {
    if (!newOptionName.trim()) return;
    if (options.some(o => o.name.toLowerCase() === newOptionName.toLowerCase())) return;

    onOptionsChange([...options, { name: newOptionName.trim(), values: [] }]);
    setNewOptionName('');
  };

  const removeOption = (index: number) => {
    const newOptions = options.filter((_, i) => i !== index);
    onOptionsChange(newOptions);
  };

  const addValue = (optionIndex: number) => {
    const value = newValueInputs[optionIndex]?.trim();
    if (!value) return;

    const option = options[optionIndex];
    if (option.values.includes(value)) return;

    const newOptions = [...options];
    newOptions[optionIndex] = {
      ...option,
      values: [...option.values, value],
    };
    onOptionsChange(newOptions);
    setNewValueInputs({ ...newValueInputs, [optionIndex]: '' });
  };

  const removeValue = (optionIndex: number, valueIndex: number) => {
    const newOptions = [...options];
    newOptions[optionIndex] = {
      ...newOptions[optionIndex],
      values: newOptions[optionIndex].values.filter((_, i) => i !== valueIndex),
    };
    onOptionsChange(newOptions);
  };

  const updateVariantField = (variantIndex: number, field: string, value: unknown) => {
    const newVariants = [...variants];
    newVariants[variantIndex] = { ...newVariants[variantIndex], [field]: value };
    onVariantsChange(newVariants);
  };

  const previewCombinations = options.length > 0 && options.every(o => o.values.length > 0)
    ? generateVariantCombinations(options)
    : [];

  const suggestedOptions = ['Size', 'Color', 'Material', 'Style', 'Capacity'];
  const unusedSuggestions = suggestedOptions.filter(
    s => !options.some(o => o.name.toLowerCase() === s.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Layers className="h-5 w-5" />
          Variants
        </CardTitle>
        <CardDescription>
          Create product variations like different sizes or colors
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Option Builder */}
        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Option name (e.g., Size, Color)"
              value={newOptionName}
              onChange={(e) => setNewOptionName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addOption()}
            />
            <Button type="button" onClick={addOption} disabled={!newOptionName.trim()}>
              <Plus className="h-4 w-4 mr-1" />
              Add Option
            </Button>
          </div>

          {unusedSuggestions.length > 0 && options.length < 3 && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Suggestions:</span>
              {unusedSuggestions.map((suggestion) => (
                <Badge
                  key={suggestion}
                  variant="outline"
                  className="cursor-pointer hover:bg-muted"
                  onClick={() => {
                    onOptionsChange([...options, { name: suggestion, values: [] }]);
                  }}
                >
                  + {suggestion}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Options List */}
        {options.map((option, optionIndex) => (
          <div key={optionIndex} className="p-4 rounded-lg border space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-medium">{option.name}</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeOption(optionIndex)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {option.values.map((value, valueIndex) => (
                <Badge key={valueIndex} variant="secondary" className="gap-1 pr-1">
                  {value}
                  <button
                    type="button"
                    onClick={() => removeValue(optionIndex, valueIndex)}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                placeholder={`Add ${option.name.toLowerCase()} value`}
                value={newValueInputs[optionIndex] || ''}
                onChange={(e) => setNewValueInputs({ ...newValueInputs, [optionIndex]: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && addValue(optionIndex)}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => addValue(optionIndex)}
                disabled={!newValueInputs[optionIndex]?.trim()}
              >
                Add
              </Button>
            </div>
          </div>
        ))}

        {/* Generate Variants Preview */}
        {previewCombinations.length > 0 && (
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Preview</Label>
                <p className="text-sm text-muted-foreground">
                  {previewCombinations.length} variant{previewCombinations.length !== 1 ? 's' : ''} will be created
                </p>
              </div>
              <Button type="button" onClick={onGenerateVariants}>
                <Shuffle className="h-4 w-4 mr-2" />
                Generate Variants
              </Button>
            </div>

            <div className="max-h-48 overflow-y-auto rounded-lg border">
              <div className="flex flex-wrap gap-2 p-3">
                {previewCombinations.slice(0, 20).map((combo, i) => (
                  <Badge key={i} variant="outline">
                    {Object.values(combo).join(' / ')}
                  </Badge>
                ))}
                {previewCombinations.length > 20 && (
                  <Badge variant="outline">+{previewCombinations.length - 20} more</Badge>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Variants Table */}
        {variants.length > 0 && (
          <div className="space-y-4 pt-4 border-t">
            <Label className="text-base">Variant Details</Label>
            <div className="rounded-lg border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Variant</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Price ({currency})</TableHead>
                    <TableHead>Stock</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {variants.map((variant, index) => {
                    const optionValues = typeof variant.option_values === 'object' 
                      ? variant.option_values as Record<string, string>
                      : {};
                    return (
                      <TableRow key={variant.id || index}>
                        <TableCell className="font-medium">
                          {Object.values(optionValues).join(' / ') || 'Default'}
                        </TableCell>
                        <TableCell>
                          <Input
                            value={variant.sku || ''}
                            onChange={(e) => updateVariantField(index, 'sku', e.target.value)}
                            className="w-32"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            step={0.01}
                            value={variant.price ?? basePrice}
                            onChange={(e) => updateVariantField(index, 'price', parseFloat(e.target.value) || 0)}
                            className="w-24"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min={0}
                            value={variant.stock_quantity ?? 0}
                            onChange={(e) => updateVariantField(index, 'stock_quantity', parseInt(e.target.value) || 0)}
                            className="w-20"
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
