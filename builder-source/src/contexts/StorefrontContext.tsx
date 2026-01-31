import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Storefront, 
  StorefrontConfig, 
  StorefrontSettings, 
  StorefrontPage,
  StorefrontTheme,
  defaultStorefrontConfig, 
  defaultBranding 
} from '@/types/storefront';
import { useToast } from '@/hooks/use-toast';
import type { Json } from '@/integrations/supabase/types';

interface StorefrontContextType {
  storefront: Storefront | null;
  theme: StorefrontTheme;
  settings: StorefrontSettings[];
  pages: StorefrontPage[];
  loading: boolean;
  saving: boolean;
  updateStorefront: (data: Partial<Storefront>) => Promise<void>;
  updateDraftConfig: (config: StorefrontConfig) => Promise<void>;
  updateTheme: (theme: Partial<StorefrontTheme>) => Promise<void>;
  updateSettings: (type: string, data: Record<string, unknown>) => Promise<void>;
  createPage: (page: Partial<StorefrontPage>) => Promise<StorefrontPage | null>;
  updatePage: (id: string, data: Partial<StorefrontPage>) => Promise<void>;
  deletePage: (id: string) => Promise<void>;
  publish: () => Promise<void>;
  revertToPublished: () => Promise<void>;
  refetch: () => Promise<void>;
}

const StorefrontContext = createContext<StorefrontContextType | undefined>(undefined);

export const StorefrontProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [storefront, setStorefront] = useState<Storefront | null>(null);
  const [settings, setSettings] = useState<StorefrontSettings[]>([]);
  const [pages, setPages] = useState<StorefrontPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const theme = storefront?.draft_config?.theme || defaultStorefrontConfig.theme;

  const fetchStorefront = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('storefronts')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const draftConfig = (data.draft_config as unknown as StorefrontConfig) || defaultStorefrontConfig;
        const publishedConfig = data.published_config 
          ? (data.published_config as unknown as StorefrontConfig)
          : null;
        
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

        // Fetch settings
        const { data: settingsData } = await supabase
          .from('storefront_settings')
          .select('*')
          .eq('storefront_id', data.id);
        
        if (settingsData) {
          setSettings(settingsData as unknown as StorefrontSettings[]);
        }

        // Fetch pages
        const { data: pagesData } = await supabase
          .from('storefront_pages')
          .select('*')
          .eq('storefront_id', data.id);
        
        if (pagesData) {
          setPages(pagesData as unknown as StorefrontPage[]);
        }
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

  const updateStorefront = async (data: Partial<Storefront>) => {
    if (!storefront || !user) return;

    setSaving(true);
    try {
      // Convert to plain object without draft_config/published_config to avoid type issues
      const { draft_config, published_config, ...updateData } = data;
      
      const { error } = await supabase
        .from('storefronts')
        .update(updateData)
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront(prev => prev ? { ...prev, ...data } : null);
    } catch (error) {
      console.error('Error updating storefront:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update storefront.',
      });
    } finally {
      setSaving(false);
    }
  };

  const updateDraftConfig = async (config: StorefrontConfig) => {
    if (!storefront || !user) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefronts')
        .update({ draft_config: config as unknown as Json })
        .eq('id', storefront.id);

      if (error) throw error;

      setStorefront(prev => prev ? { ...prev, draft_config: config } : null);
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

  const updateTheme = async (themeUpdate: Partial<StorefrontTheme>) => {
    if (!storefront) return;

    const newConfig: StorefrontConfig = {
      ...storefront.draft_config,
      theme: { ...storefront.draft_config.theme, ...themeUpdate },
    };
    await updateDraftConfig(newConfig);
  };

  const updateSettings = async (type: string, data: Record<string, unknown>) => {
    if (!storefront) return;

    setSaving(true);
    try {
      const { data: existing } = await supabase
        .from('storefront_settings')
        .select('id')
        .eq('storefront_id', storefront.id)
        .eq('settings_type', type)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('storefront_settings')
          .update({ settings_data: data as unknown as Json })
          .eq('id', existing.id);
      } else {
        await supabase
          .from('storefront_settings')
          .insert({
            storefront_id: storefront.id,
            settings_type: type,
            settings_data: data as unknown as Json,
          });
      }

      await fetchStorefront();
    } catch (error) {
      console.error('Error updating settings:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  const createPage = async (page: Partial<StorefrontPage>): Promise<StorefrontPage | null> => {
    if (!storefront) return null;

    setSaving(true);
    try {
      const { data, error } = await supabase
        .from('storefront_pages')
        .insert({
          storefront_id: storefront.id,
          slug: page.slug || 'new-page',
          title: page.title || 'New Page',
          page_type: page.page_type || 'custom',
          content: (page.content || {}) as unknown as Json,
          seo_title: page.seo_title,
          seo_description: page.seo_description,
          is_published: page.is_published || false,
        })
        .select()
        .single();

      if (error) throw error;

      const newPage = data as unknown as StorefrontPage;
      setPages(prev => [...prev, newPage]);
      return newPage;
    } catch (error) {
      console.error('Error creating page:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to create page.',
      });
      return null;
    } finally {
      setSaving(false);
    }
  };

  const updatePage = async (id: string, data: Partial<StorefrontPage>) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefront_pages')
        .update({
          ...data,
          content: data.content as unknown as Json,
        })
        .eq('id', id);

      if (error) throw error;

      setPages(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
    } catch (error) {
      console.error('Error updating page:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update page.',
      });
    } finally {
      setSaving(false);
    }
  };

  const deletePage = async (id: string) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('storefront_pages')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setPages(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting page:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete page.',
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

      setStorefront(prev =>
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

      setStorefront(prev =>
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

  return (
    <StorefrontContext.Provider
      value={{
        storefront,
        theme,
        settings,
        pages,
        loading,
        saving,
        updateStorefront,
        updateDraftConfig,
        updateTheme,
        updateSettings,
        createPage,
        updatePage,
        deletePage,
        publish,
        revertToPublished,
        refetch: fetchStorefront,
      }}
    >
      {children}
    </StorefrontContext.Provider>
  );
};

export const useStorefrontContext = () => {
  const context = useContext(StorefrontContext);
  if (context === undefined) {
    throw new Error('useStorefrontContext must be used within a StorefrontProvider');
  }
  return context;
};
