import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, AlertCircle } from 'lucide-react';

interface SEOSectionProps {
  seoTitle: string | null;
  seoDescription: string | null;
  seoKeywords: string | null;
  slug: string;
  productName: string;
  onChange: (values: {
    seoTitle?: string | null;
    seoDescription?: string | null;
    seoKeywords?: string | null;
    slug?: string;
  }) => void;
}

export const SEOSection = ({
  seoTitle,
  seoDescription,
  seoKeywords,
  slug,
  productName,
  onChange,
}: SEOSectionProps) => {
  const displayTitle = seoTitle || productName;
  const titleLength = displayTitle.length;
  const descLength = (seoDescription || '').length;

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Search className="h-5 w-5" />
          Search Engine Optimization
        </CardTitle>
        <CardDescription>
          Optimize how this product appears in search results
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Preview */}
        <div className="p-4 rounded-lg bg-muted/50 space-y-1">
          <p className="text-sm text-muted-foreground">Search Preview</p>
          <div className="space-y-1">
            <h3 className="text-lg text-blue-600 hover:underline cursor-pointer truncate">
              {displayTitle || 'Product Title'}
            </h3>
            <p className="text-sm text-green-700">
              yourstore.com/products/{slug || 'product-slug'}
            </p>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {seoDescription || 'Add a meta description to help customers find this product...'}
            </p>
          </div>
        </div>

        {/* URL Slug */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="slug">URL Slug *</Label>
            <button
              type="button"
              className="text-sm text-primary hover:underline"
              onClick={() => onChange({ slug: generateSlug(productName) })}
            >
              Generate from title
            </button>
          </div>
          <div className="flex items-center">
            <span className="px-3 h-10 flex items-center text-sm text-muted-foreground bg-muted rounded-l-md border border-r-0">
              /products/
            </span>
            <Input
              id="slug"
              value={slug}
              onChange={(e) => onChange({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
              className="rounded-l-none"
              placeholder="product-url-slug"
            />
          </div>
        </div>

        {/* Meta Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="seoTitle">Meta Title</Label>
            <span className={`text-sm ${titleLength > 60 ? 'text-destructive' : 'text-muted-foreground'}`}>
              {titleLength}/60
            </span>
          </div>
          <Input
            id="seoTitle"
            value={seoTitle ?? ''}
            onChange={(e) => onChange({ seoTitle: e.target.value || null })}
            placeholder={productName || 'Enter meta title'}
          />
          {titleLength > 60 && (
            <div className="flex items-center gap-1 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              Title may be truncated in search results
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            Leave empty to use product name
          </p>
        </div>

        {/* Meta Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="seoDescription">Meta Description</Label>
            <span className={`text-sm ${descLength > 160 ? 'text-destructive' : 'text-muted-foreground'}`}>
              {descLength}/160
            </span>
          </div>
          <Textarea
            id="seoDescription"
            value={seoDescription ?? ''}
            onChange={(e) => onChange({ seoDescription: e.target.value || null })}
            placeholder="Brief description for search engines..."
            rows={3}
          />
          {descLength > 160 && (
            <div className="flex items-center gap-1 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              Description may be truncated in search results
            </div>
          )}
        </div>

        {/* Keywords */}
        <div className="space-y-2">
          <Label htmlFor="seoKeywords">Keywords</Label>
          <Input
            id="seoKeywords"
            value={seoKeywords ?? ''}
            onChange={(e) => onChange({ seoKeywords: e.target.value || null })}
            placeholder="keyword1, keyword2, keyword3"
          />
          <p className="text-xs text-muted-foreground">
            Comma-separated keywords for internal search (not heavily used by search engines)
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
