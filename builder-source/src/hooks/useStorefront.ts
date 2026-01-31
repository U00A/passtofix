import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Storefront, StorefrontConfig, defaultStorefrontConfig, defaultBranding } from '@/types/storefront';
import { useToast } from '@/hooks/use-toast';
import type { Json } from '@/integrations/supabase/types';

export const useStorefront = () => {
  const [storefront, setStorefront] = useState<Storefront | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchStorefront = useCallback(async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('storefronts')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        // Parse the JSON config - ensure proper typing and backward compatibility
        const draftConfig = (data.draft_config as unknown as StorefrontConfig) || defaultStorefrontConfig;
        const publishedConfig = data.published_config 
          ? (data.published_config as unknown as StorefrontConfig)
          : null;
        
        // Ensure branding exists for backward compatibility
        const parsedStorefront: Storefront = {
          ...data,
          draft_config: {
            ...draftConfig,
            branding: draftConfig.branding || defaultBranding,
          },
          published_config: publishedConfig ? {
            ...publishedConfig,
            branding: publishedConfig.branding || defaultBranding,
          } : null,
        };
        setStorefront(parsedStorefront);
      } else {
        // Create a new storefront for this user
        const { data: newData, error: createError } = await supabase
          .from('storefronts')
          .insert([{
            user_id: user.id,
            name: 'My Store',
            slug: `store-${Date.now()}`,
            draft_config: defaultStorefrontConfig as unknown as Json,
          }])
          .select()
          .single();

        if (createError) throw createError;

        const parsedStorefront: Storefront = {
          ...newData,
          draft_config: (newData.draft_config as unknown as StorefrontConfig) || defaultStorefrontConfig,
          published_config: null,
        };
        setStorefront(parsedStorefront);
      }
    } catch (error) {
      console.error('Error fetching storefront:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load your storefront.',
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    fetchStorefront();
  }, [fetchStorefront]);

  const updateDraftConfig = async (config: StorefrontConfig) => {
    if (!storefront || !user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefronts')
        .update({ draft_config: config as unknown as Json })
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront((prev) => prev ? { ...prev, draft_config: config } : null);
    } catch (error) {
      console.error('Error saving draft:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save changes.',
      });
    } finally {
      setSaving(false);
    }
  };

  const publish = async () => {
    if (!storefront || !user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefronts')
        .update({
          published_config: storefront.draft_config as unknown as Json,
          is_published: true,
          published_at: new Date().toISOString(),
        })
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront((prev) =>
        prev
          ? {
              ...prev,
              published_config: prev.draft_config,
              is_published: true,
              published_at: new Date().toISOString(),
            }
          : null
      );

      toast({
        title: 'Published!',
        description: 'Your storefront is now live.',
      });
    } catch (error) {
      console.error('Error publishing:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to publish storefront.',
      });
    } finally {
      setSaving(false);
    }
  };

  const revertToPublished = async () => {
    if (!storefront || !storefront.published_config) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefronts')
        .update({ draft_config: storefront.published_config as unknown as Json })
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront((prev) =>
        prev && prev.published_config
          ? { ...prev, draft_config: prev.published_config }
          : prev
      );

      toast({
        title: 'Reverted',
        description: 'Draft reverted to published version.',
      });
    } catch (error) {
      console.error('Error reverting:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to revert changes.',
      });
    } finally {
      setSaving(false);
    }
  };

  const updateStoreName = async (name: string) => {
    if (!storefront) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefronts')
        .update({ name })
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront((prev) => prev ? { ...prev, name } : null);
    } catch (error) {
      console.error('Error updating store name:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update store name.',
      });
    } finally {
      setSaving(false);
    }
  };

  return {
    storefront,
    loading,
    saving,
    updateDraftConfig,
    publish,
    revertToPublished,
    updateStoreName,
    refetch: fetchStorefront,
  };
};
