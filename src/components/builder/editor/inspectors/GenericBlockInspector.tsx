import { StorefrontSection } from '@/types/storefront';
import { BlockSettingDefinition } from '@/types/builder';
import { getBlockDefinition } from '@/lib/builder/blockDefinitions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import ColorPicker from '../ColorPicker';
import ImageUploader from '../ImageUploader';

interface GenericBlockInspectorProps {
  section: StorefrontSection;
  onUpdate: (section: StorefrontSection) => void;
}

const GenericBlockInspector = ({ section, onUpdate }: GenericBlockInspectorProps) => {
  const definition = getBlockDefinition(section.type);

  const handleUpdate = (key: string, value: unknown) => {
    onUpdate({
      ...section,
      props: {
        ...section.props,
        [key]: value,
      },
    });
  };

  if (!definition) {
    return (
      <p className="text-sm text-muted-foreground">
        No settings available for this block type.
      </p>
    );
  }

  if (definition.settings.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        This block type uses a dedicated inspector or has no configurable settings.
      </p>
    );
  }

  const renderSettingControl = (setting: BlockSettingDefinition) => {
    const value = (section.props as Record<string, unknown>)[setting.key];

    switch (setting.type) {
      case 'text':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Input
              id={setting.key}
              value={(value as string) || ''}
              placeholder={setting.placeholder}
              onChange={(e) => handleUpdate(setting.key, e.target.value)}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'textarea':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Textarea
              id={setting.key}
              value={(value as string) || ''}
              placeholder={setting.placeholder}
              onChange={(e) => handleUpdate(setting.key, e.target.value)}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'number':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Input
              id={setting.key}
              type="number"
              value={String((value as number) ?? setting.defaultValue ?? 0)}
              min={setting.min}
              max={setting.max}
              step={setting.step || 1}
              onChange={(e) => handleUpdate(setting.key, Number(e.target.value))}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'select':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Select
              value={(value as string) || ''}
              onValueChange={(val) => handleUpdate(setting.key, val)}
            >
              <SelectTrigger>
                <SelectValue placeholder={setting.placeholder || 'Select...'} />
              </SelectTrigger>
              <SelectContent>
                {setting.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'switch':
        return (
          <div key={setting.key} className="flex items-center justify-between py-2">
            <div>
              <Label htmlFor={setting.key}>{setting.label}</Label>
              {setting.description && (
                <p className="text-xs text-muted-foreground">{setting.description}</p>
              )}
            </div>
            <Switch
              id={setting.key}
              checked={Boolean(value)}
              onCheckedChange={(checked) => handleUpdate(setting.key, checked)}
            />
          </div>
        );

      case 'color':
        return (
          <div key={setting.key}>
            <ColorPicker
              label={setting.label}
              value={(value as string) || '0 0% 0%'}
              onChange={(color) => handleUpdate(setting.key, color)}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'url':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Input
              id={setting.key}
              type="url"
              value={(value as string) || ''}
              placeholder={setting.placeholder || 'https://...'}
              onChange={(e) => handleUpdate(setting.key, e.target.value)}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'image':
        return (
          <div key={setting.key} className="space-y-2">
            <Label>{setting.label}</Label>
            <ImageUploader
              value={(value as string) || ''}
              onChange={(url) => handleUpdate(setting.key, url)}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'range':
        return (
          <div key={setting.key} className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={setting.key}>{setting.label}</Label>
              <span className="text-sm text-muted-foreground">{String(value ?? setting.defaultValue ?? 50)}</span>
            </div>
            <input
              id={setting.key}
              type="range"
              className="w-full"
              value={String((value as number) ?? setting.defaultValue ?? 50)}
              min={setting.min ?? 0}
              max={setting.max ?? 100}
              step={setting.step ?? 1}
              onChange={(e) => handleUpdate(setting.key, Number(e.target.value))}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      case 'date':
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Input
              id={setting.key}
              type="datetime-local"
              value={(value as string)?.slice(0, 16) || ''}
              onChange={(e) => handleUpdate(setting.key, new Date(e.target.value).toISOString())}
            />
            {setting.description && (
              <p className="text-xs text-muted-foreground">{setting.description}</p>
            )}
          </div>
        );

      default:
        return (
          <div key={setting.key} className="space-y-2">
            <Label htmlFor={setting.key}>{setting.label}</Label>
            <Input
              id={setting.key}
              value={String(value || '')}
              onChange={(e) => handleUpdate(setting.key, e.target.value)}
            />
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      {definition.settings.map((setting) => renderSettingControl(setting))}
    </div>
  );
};

export default GenericBlockInspector;
