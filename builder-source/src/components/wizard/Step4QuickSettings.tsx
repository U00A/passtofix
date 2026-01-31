import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Settings, Globe, Banknote, Clock } from 'lucide-react';
import { InitialSettings } from '@/types/storefront';

interface Step4QuickSettingsProps {
  data: InitialSettings;
  onChange: (data: InitialSettings) => void;
  onFinish: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

const languages = [
  { value: 'ar', label: 'العربية (Arabic)' },
  { value: 'fr', label: 'Français (French)' },
  { value: 'en', label: 'English' },
];

const currencies = [
  { value: 'DZD', label: 'DZD - Algerian Dinar' },
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'USD', label: 'USD - US Dollar' },
];

const timezones = [
  { value: 'Africa/Algiers', label: 'Algeria (GMT+1)' },
  { value: 'Europe/Paris', label: 'Paris (GMT+1/+2)' },
  { value: 'UTC', label: 'UTC' },
];

export const Step4QuickSettings = ({
  data,
  onChange,
  onFinish,
  onBack,
  isLoading,
}: Step4QuickSettingsProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Quick Settings</h2>
        <p className="text-muted-foreground mt-2">
          Configure basic settings for your store. You can change these later.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Regional Settings
          </CardTitle>
          <CardDescription>
            Set your store's language, currency, and timezone
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary Language */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Primary Language
            </Label>
            <Select
              value={data.primaryLanguage}
              onValueChange={(value: 'ar' | 'fr' | 'en') =>
                onChange({ ...data, primaryLanguage: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map(lang => (
                  <SelectItem key={lang.value} value={lang.value}>
                    {lang.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              The main language for your storefront
            </p>
          </div>

          {/* Currency */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Banknote className="h-4 w-4" />
              Currency
            </Label>
            <Select
              value={data.currency}
              onValueChange={value => onChange({ ...data, currency: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                {currencies.map(curr => (
                  <SelectItem key={curr.value} value={curr.value}>
                    {curr.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Default currency for product prices
            </p>
          </div>

          {/* Timezone */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Timezone
            </Label>
            <Select
              value={data.timezone}
              onValueChange={value => onChange({ ...data, timezone: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select timezone" />
              </SelectTrigger>
              <SelectContent>
                {timezones.map(tz => (
                  <SelectItem key={tz.value} value={tz.value}>
                    {tz.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Used for order timestamps and scheduling
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="max-w-2xl mx-auto bg-muted/50">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            You're almost done! Click "Create Store" to finish setup and start
            customizing your storefront.
          </p>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack} disabled={isLoading}>
          Back
        </Button>
        <Button onClick={onFinish} size="lg" disabled={isLoading}>
          {isLoading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
              Creating...
            </>
          ) : (
            'Create Store'
          )}
        </Button>
      </div>
    </div>
  );
};
