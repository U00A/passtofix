import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Globe, Link2, CheckCircle2, XCircle } from 'lucide-react';
import { DomainConfig } from '@/types/storefront';
import { cn } from '@/lib/utils';

interface Step3DomainSetupProps {
  data: DomainConfig;
  onChange: (data: DomainConfig) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Step3DomainSetup = ({
  data,
  onChange,
  onNext,
  onBack,
}: Step3DomainSetupProps) => {
  const [subdomainAvailable, setSubdomainAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);

  const checkSubdomainAvailability = async (subdomain: string) => {
    if (!subdomain || subdomain.length < 3) {
      setSubdomainAvailable(null);
      return;
    }
    
    setChecking(true);
    // Simulate availability check - in production, this would be an API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo, consider all subdomains available unless they contain "taken"
    setSubdomainAvailable(!subdomain.toLowerCase().includes('taken'));
    setChecking(false);
  };

  const handleSubdomainChange = (value: string) => {
    const sanitized = value.toLowerCase().replace(/[^a-z0-9-]/g, '');
    onChange({ ...data, subdomain: sanitized });
    checkSubdomainAvailability(sanitized);
  };

  const isValid =
    data.type === 'subdomain'
      ? data.subdomain && data.subdomain.length >= 3 && subdomainAvailable === true
      : data.customDomain && data.customDomain.length > 0;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Domain Setup</h2>
        <p className="text-muted-foreground mt-2">
          Choose how customers will access your store
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Store URL
          </CardTitle>
          <CardDescription>
            Select your preferred domain option
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup
            value={data.type}
            onValueChange={(value: 'subdomain' | 'custom') =>
              onChange({ ...data, type: value })
            }
          >
            {/* Subdomain Option */}
            <div
              className={cn(
                'flex items-start space-x-3 rounded-lg border p-4 cursor-pointer transition-colors',
                data.type === 'subdomain' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
              )}
              onClick={() => onChange({ ...data, type: 'subdomain' })}
            >
              <RadioGroupItem value="subdomain" id="subdomain" className="mt-1" />
              <div className="flex-1 space-y-3">
                <div>
                  <Label htmlFor="subdomain" className="text-base font-medium cursor-pointer">
                    Free Subdomain
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Get a free yourstore.repairtech.dz address
                  </p>
                </div>
                
                {data.type === 'subdomain' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="yourstore"
                        value={data.subdomain || ''}
                        onChange={e => handleSubdomainChange(e.target.value)}
                        className="max-w-[200px]"
                      />
                      <span className="text-muted-foreground">.repairtech.dz</span>
                      {checking && (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      )}
                      {!checking && subdomainAvailable === true && (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      )}
                      {!checking && subdomainAvailable === false && (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                    {subdomainAvailable === false && (
                      <p className="text-sm text-destructive">
                        This subdomain is already taken. Try another one.
                      </p>
                    )}
                    {subdomainAvailable === true && (
                      <p className="text-sm text-green-600">
                        Great! This subdomain is available.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Custom Domain Option */}
            <div
              className={cn(
                'flex items-start space-x-3 rounded-lg border p-4 cursor-pointer transition-colors',
                data.type === 'custom' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
              )}
              onClick={() => onChange({ ...data, type: 'custom' })}
            >
              <RadioGroupItem value="custom" id="custom" className="mt-1" />
              <div className="flex-1 space-y-3">
                <div>
                  <Label htmlFor="custom" className="text-base font-medium cursor-pointer flex items-center gap-2">
                    <Link2 className="h-4 w-4" />
                    Custom Domain
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Use your own domain (e.g., www.yourstore.com)
                  </p>
                </div>
                
                {data.type === 'custom' && (
                  <div className="space-y-2">
                    <Input
                      placeholder="www.yourstore.com"
                      value={data.customDomain || ''}
                      onChange={e => onChange({ ...data, customDomain: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      You'll need to configure DNS records after setup
                    </p>
                  </div>
                )}
              </div>
            </div>
          </RadioGroup>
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
