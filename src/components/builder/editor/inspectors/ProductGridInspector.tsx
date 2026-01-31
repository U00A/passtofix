import { ProductGridProps, ProductItem } from '@/types/storefront';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import ImageUploader from '../ImageUploader';
import ColorPicker from '../ColorPicker';
import { useState } from 'react';

interface ProductGridInspectorProps {
  props: ProductGridProps;
  onUpdate: <K extends keyof ProductGridProps>(key: K, value: ProductGridProps[K]) => void;
}

const ProductGridInspector = ({ props, onUpdate }: ProductGridInspectorProps) => {
  const [openSections, setOpenSections] = useState({
    header: true,
    colors: false,
    layout: false,
    products: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const updateProduct = (index: number, updates: Partial<ProductItem>) => {
    const newProducts = [...props.products];
    newProducts[index] = { ...newProducts[index], ...updates };
    onUpdate('products', newProducts);
  };

  const addProduct = () => {
    const newProduct: ProductItem = {
      id: `product-${Date.now()}`,
      name: 'New Product',
      price: '$0.00',
      image: '',
      link: '#',
    };
    onUpdate('products', [...props.products, newProduct]);
  };

  const removeProduct = (index: number) => {
    const newProducts = props.products.filter((_, i) => i !== index);
    onUpdate('products', newProducts);
  };

  return (
    <div className="space-y-4">
      {/* Header Section */}
      <Collapsible open={openSections.header} onOpenChange={() => toggleSection('header')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Header
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.header ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={props.title}
              onChange={(e) => onUpdate('title', e.target.value)}
              placeholder="Featured Products"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={props.subtitle}
              onChange={(e) => onUpdate('subtitle', e.target.value)}
              placeholder="Check out our best sellers"
              rows={2}
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Colors Section */}
      <Collapsible open={openSections.colors} onOpenChange={() => toggleSection('colors')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Colors
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.colors ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <ColorPicker
            value={props.backgroundColor || '0 0% 100%'}
            onChange={(value) => onUpdate('backgroundColor', value)}
            label="Section Background"
          />

          <ColorPicker
            value={props.cardBackgroundColor || '210 40% 96.1%'}
            onChange={(value) => onUpdate('cardBackgroundColor', value)}
            label="Card Background"
          />

          <ColorPicker
            value={props.priceColor || '222.2 47.4% 11.2%'}
            onChange={(value) => onUpdate('priceColor', value)}
            label="Price Color"
          />

          <div className="flex items-center justify-between">
            <Label htmlFor="showPrices">Show Prices</Label>
            <Switch
              id="showPrices"
              checked={props.showPrices !== false}
              onCheckedChange={(checked) => onUpdate('showPrices', checked)}
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Layout Section */}
      <Collapsible open={openSections.layout} onOpenChange={() => toggleSection('layout')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Layout & Style
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.layout ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label>Columns</Label>
            <Select
              value={String(props.columns)}
              onValueChange={(value) => onUpdate('columns', parseInt(value) as 2 | 3 | 4)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2">2 Columns</SelectItem>
                <SelectItem value="3">3 Columns</SelectItem>
                <SelectItem value="4">4 Columns</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Card Style</Label>
            <Select
              value={props.cardStyle || 'minimal'}
              onValueChange={(value) => onUpdate('cardStyle', value as 'minimal' | 'bordered' | 'shadow')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minimal">Minimal</SelectItem>
                <SelectItem value="bordered">Bordered</SelectItem>
                <SelectItem value="shadow">Shadow</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Image Aspect Ratio</Label>
            <Select
              value={props.imageRatio || 'square'}
              onValueChange={(value) => onUpdate('imageRatio', value as 'square' | 'portrait' | 'landscape')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="square">Square (1:1)</SelectItem>
                <SelectItem value="portrait">Portrait (3:4)</SelectItem>
                <SelectItem value="landscape">Landscape (4:3)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Gap Size</Label>
            <Select
              value={props.gap || 'normal'}
              onValueChange={(value) => onUpdate('gap', value as 'tight' | 'normal' | 'spacious')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tight">Tight</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="spacious">Spacious</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Products Section */}
      <Collapsible open={openSections.products} onOpenChange={() => toggleSection('products')}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          Products ({props.products.length})
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.products ? 'rotate-180' : ''}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <Button variant="outline" size="sm" onClick={addProduct} className="w-full">
            <Plus className="h-3 w-3 mr-1" />
            Add Product
          </Button>

          <div className="space-y-4">
            {props.products.map((product, index) => (
              <div key={product.id} className="p-3 border rounded-md space-y-3 bg-muted/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Product {index + 1}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => removeProduct(index)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>

                <ImageUploader
                  value={product.image}
                  onChange={(url) => updateProduct(index, { image: url })}
                  label="Image"
                />

                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={product.name}
                    onChange={(e) => updateProduct(index, { name: e.target.value })}
                    placeholder="Product name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input
                      value={product.price}
                      onChange={(e) => updateProduct(index, { price: e.target.value })}
                      placeholder="$29.99"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Link</Label>
                    <Input
                      value={product.link}
                      onChange={(e) => updateProduct(index, { link: e.target.value })}
                      placeholder="#"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default ProductGridInspector;
