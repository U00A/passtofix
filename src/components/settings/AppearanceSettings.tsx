import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin, Globe, Check } from 'lucide-react';

interface AppearanceSettingsProps {
  profile: any;
  onSave: (data: any) => Promise<void>;
}

const ACCENT_COLORS = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Green', value: '#10b981' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Violet', value: '#8b5cf6' },
];

export function AppearanceSettings({ profile, onSave }: AppearanceSettingsProps) {
  const [accentColor, setAccentColor] = useState(profile?.profileAccentColor || '#3b82f6');
  
  // Safely parse socialLinks if it's a string, or use as object
  let initialSocials: any = {};
  try {
    initialSocials = typeof profile?.socialLinks === 'string' 
      ? JSON.parse(profile.socialLinks || '{}') 
      : (profile?.socialLinks || {});
  } catch (e) {
    console.error("Failed to parse socialLinks", e);
  }

  const [socials, setSocials] = useState({
    twitter: initialSocials.twitter || '',
    github: initialSocials.github || '',
    linkedin: initialSocials.linkedin || '',
    website: initialSocials.website || '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSocialChange = (key: string, value: string) => {
    setSocials(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onSave({
        profileAccentColor: accentColor,
        socialLinks: JSON.stringify(socials),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize how your profile looks to others.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Accent Color</Label>
            <div className="flex flex-wrap gap-3">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 transition-all hover:scale-110 ${
                    accentColor === color.value
                      ? 'border-foreground shadow-sm'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => setAccentColor(color.value)}
                  title={color.name}
                  aria-label={`Select ${color.name} accent color`}
                >
                  {accentColor === color.value && (
                    <Check className="h-5 w-5 text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social Links</CardTitle>
          <CardDescription>
            Add links to your social profiles and website.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="twitter">X (Twitter)</Label>
            <div className="relative">
              <Twitter className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="twitter"
                placeholder="https://x.com/username"
                className="pl-9"
                value={socials.twitter}
                onChange={(e) => handleSocialChange('twitter', e.target.value)}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="github">GitHub</Label>
            <div className="relative">
              <Github className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="github"
                placeholder="https://github.com/username"
                className="pl-9"
                value={socials.github}
                onChange={(e) => handleSocialChange('github', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="linkedin"
                placeholder="https://linkedin.com/in/username"
                className="pl-9"
                value={socials.linkedin}
                onChange={(e) => handleSocialChange('linkedin', e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="website"
                placeholder="https://yourwebsite.com"
                className="pl-9"
                value={socials.website}
                onChange={(e) => handleSocialChange('website', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Save Appearance Settings'}
        </Button>
      </div>
    </div>
  );
}
