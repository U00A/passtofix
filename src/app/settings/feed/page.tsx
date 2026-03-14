'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { LayoutGrid, AlertCircle, Clock, Filter, EyeOff, Save, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { toast } from 'sonner';
import MobilePageHeader from '@/components/layout/MobilePageHeader';
import Link from 'next/link';

interface FeedPreference {
  showProblems: boolean;
  showMarketplace: boolean;
  maxContentAge: number;
}

export default function FeedSettingsPage() {
  const { status } = useSession();
  const router = useRouter();
  
  const [preferences, setPreferences] = useState<FeedPreference>({
    showProblems: true,
    showMarketplace: true,
    maxContentAge: 30,
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    async function fetchPreferences() {
      try {
        const res = await fetch('/api/settings/feed');
        if (res.ok) {
          const data = await res.json();
          setPreferences({
            showProblems: data.showProblems ?? true,
            showMarketplace: data.showMarketplace ?? true,
            maxContentAge: data.maxContentAge ?? 30,
          });
        }
      } catch (error) {
        toast.error('Failed to load feed preferences');
      } finally {
        setIsLoading(false);
      }
    }

    if (status === 'authenticated') {
      fetchPreferences();
    }
  }, [status]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/settings/feed', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (res.ok) {
        toast.success('Feed preferences saved');
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      toast.error('Failed to save feed preferences');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || status === 'loading') {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <MobilePageHeader title="Feed Preferences" fallbackHref="/settings" />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link 
          href="/settings" 
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Settings
        </Link>
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Feed Preferences</h1>
          <p className="text-muted-foreground">Customize your curated feed experience.</p>
        </div>

        <div className="space-y-8">
          {/* Content Types */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-primary" />
              Content Types
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Problems & Answers</h4>
                  <p className="text-sm text-muted-foreground">Show community questions and solutions in your feed.</p>
                </div>
                <Switch 
                  checked={preferences.showProblems}
                  onCheckedChange={(c) => setPreferences(p => ({ ...p, showProblems: c }))}
                />
              </div>
              
              <div className="h-px bg-border" />
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Marketplace Items</h4>
                  <p className="text-sm text-muted-foreground">Show products and services in your feed.</p>
                </div>
                <Switch 
                  checked={preferences.showMarketplace}
                  onCheckedChange={(c) => setPreferences(p => ({ ...p, showMarketplace: c }))}
                />
              </div>

              {!preferences.showProblems && !preferences.showMarketplace && (
                <div className="p-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-sm rounded-xl flex items-start gap-2 border border-red-100 dark:border-red-900/30">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>You have hidden all content types. Your feed will be empty until you enable at least one.</p>
                </div>
              )}
            </div>
          </div>

          {/* Freshness */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-500" />
              Content Freshness
            </h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="font-medium">Maximum Content Age</h4>
                    <p className="text-sm text-muted-foreground">Exclude posts older than a certain number of days.</p>
                  </div>
                  <span className="font-mono bg-muted px-2 py-1 rounded text-sm text-muted-foreground">
                    {preferences.maxContentAge} days
                  </span>
                </div>
                
                <Slider 
                  value={[preferences.maxContentAge]} 
                  min={1} 
                  max={90} 
                  step={1}
                  onValueChange={([val]) => setPreferences(p => ({ ...p, maxContentAge: val }))}
                  className="py-4"
                  aria-label="Max content age"
                />
                
                <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
                  <span>1 day</span>
                  <span>30 days</span>
                  <span>90 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hidden Categories (Stub for future) */}
          <div className="bg-card border border-border rounded-2xl p-6 opacity-60">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <EyeOff className="w-5 h-5 text-muted-foreground" />
              Hidden Categories
            </h3>
            <p className="text-sm text-muted-foreground mb-4">Mute specific categories you aren't interested in.</p>
            <div className="p-4 bg-muted/50 rounded-xl text-center text-sm text-muted-foreground border border-dashed border-border">
              Manage category preferences directly from the feed by hiding posts.
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button 
              size="lg" 
              onClick={handleSave} 
              disabled={isSaving}
              className="gap-2 min-w-[140px] rounded-xl shadow-lg hover:shadow-primary/20 transition-all font-bold"
            >
              {isSaving ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving</>
              ) : (
                <><Save className="w-4 h-4" /> Save Preferences</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
