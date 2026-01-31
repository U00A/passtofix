import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Building2 } from 'lucide-react';
import { BusinessInfo } from '@/types/storefront';

interface Step2BusinessInfoProps {
  data: BusinessInfo;
  onChange: (data: BusinessInfo) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Step2BusinessInfo = ({
  data,
  onChange,
  onNext,
  onBack,
}: Step2BusinessInfoProps) => {
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange({ ...data, logo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isValid = data.name.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Business Information</h2>
        <p className="text-muted-foreground mt-2">
          Tell us about your business. This helps personalize your storefront.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Basic Details
          </CardTitle>
          <CardDescription>
            Enter your business name and branding elements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Business Name */}
          <div className="space-y-2">
            <Label htmlFor="business-name">Business Name *</Label>
            <Input
              id="business-name"
              placeholder="e.g., Tech Solutions Algeria"
              value={data.name}
              onChange={e => onChange({ ...data, name: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              This will be displayed as your store name
            </p>
          </div>

          {/* Logo Upload */}
          <div className="space-y-2">
            <Label>Logo (Optional)</Label>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-lg border-2 border-dashed border-muted flex items-center justify-center overflow-hidden bg-muted/50">
                {logoPreview ? (
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Upload className="h-8 w-8 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Recommended: 200x200px, PNG or SVG
                </p>
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div className="space-y-2">
            <Label htmlFor="tagline">Tagline (Optional)</Label>
            <Textarea
              id="tagline"
              placeholder="e.g., Your trusted partner for quality products"
              value={data.tagline}
              onChange={e => onChange({ ...data, tagline: e.target.value })}
              rows={2}
            />
            <p className="text-xs text-muted-foreground">
              A short phrase that describes your business
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!isValid} size="lg">
          Continue
        </Button>
      </div>
    </div>
  );
};
