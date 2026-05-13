import { useState, useCallback } from 'react';
import { updateStorefrontConfigAction, getStorefrontConfigAction } from '@/lib/actions/vendor'; // Import server actions. Note: Next.js handles server action imports automatically but path might need adjustment if using aliases.
// Actually, for client components using server actions, we import normally.
// But we need to make sure the hook calls them correctly.

import { Storefront, StorefrontConfig, defaultStorefrontConfig, defaultBranding } from '@/types/storefront';
import { toast } from 'sonner';

// Simplified hook for MVP using just one config state (themeConfig in DB)
export const useStorefront = () => {
    // We maintain a "storefront" object structure to match the original hook's API where possible
    // but mapped to our simpler DB schema.
    const [storefront, setStorefront] = useState<Storefront | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Initial fetch needs to happen in useEffect inside the component or passed in via props.
    // Since this is a hook, we can expose a simplified fetch or rely on props.
    // The original hook fetched on mount.

    const fetchStorefront = useCallback(async () => {
        setLoading(true);
        try {
            // We use the server action to get the config
             // Note: in a real app we might pass initial data from Server Component to Client Component to avoid this fetch
            const config = await getStorefrontConfigAction();
            
            // Construct a mock Storefront object
            const response = config as any;
            const rawConfig = response as Partial<StorefrontConfig> | null;
            
            // Deep merge to ensure all required fields exist (safeguard against partial DB data)
            const loadedConfig: StorefrontConfig = {
                ...defaultStorefrontConfig,
                ...(rawConfig || {}),
                branding: { 
                    ...defaultStorefrontConfig.branding, 
                    ...(rawConfig?.branding || {}) 
                },
                theme: {
                    ...defaultStorefrontConfig.theme,
                    ...(rawConfig?.theme || {})
                }
            };
            
            setStorefront({
                id: 'current-user-store', // Mock ID
                user_id: 'current-user', // Mock ID
                username: response?.username || '', 
                name: loadedConfig.branding?.storeName || 'My Store',
                slug: response?.slug || loadedConfig.branding?.storeName?.toLowerCase().replace(/\s+/g, '-') || 'my-store',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                draft_config: loadedConfig,
                published_config: loadedConfig, // For MVP, draft = published
                is_published: true,
                published_at: new Date().toISOString(),
            });

        } catch (error) {
            console.error('Error fetching storefront:', error);
            toast.error('Failed to load storefront configuration.');
        } finally {
            setLoading(false);
        }
    }, []);

    // Load on mount if not provided via some other means?
    // For now we expose refetch and let the consumer call it or we call it.
    // The original hook called it in useEffect.
    // We will do same.

    // Note: To avoid double fetch if already provided, we might want to accept initialData.
    // But keeping it simple for migration.

    const updateDraftConfig = async (config: StorefrontConfig) => {
        setSaving(true);
        try {
            await updateStorefrontConfigAction(config);
            setStorefront(prev => prev ? { ...prev, draft_config: config } : null);
            // toast.success('Changes saved.'); // Too noisy for auto-save
        } catch (error) {
            console.error('Error saving:', error);
            toast.error('Failed to save changes.');
        } finally {
            setSaving(false);
        }
    };

    const publish = async () => {
        setSaving(true);
        try {
            if (storefront?.draft_config) {
                await updateStorefrontConfigAction(storefront.draft_config);
                // logic for "publishing" currently same as saving in our simplified model
                toast.success('Storefront published!');
            }
        } catch (error) {
            console.error('Error publishing:', error);
            toast.error('Failed to publish.');
        } finally {
            setSaving(false);
        }
    };

    const revertToPublished = async () => {
        // In our simplified model, draft IS published (mostly).
        // If we implemented separate field, we would fetch that.
        toast.info('Revert functionality not available in this version.');
    };
    
    // Auto load
    // useEffect(() => {
    //    fetchStorefront();
    // }, [fetchStorefront]);
    // Commented out auto-load to allow initialData injection pattern in Page if desired, 
    // but for drop-in replacement of existing hook usage in Editor.tsx (VisualEditor), we might need it.
    // The VisualEditor will likely call this hook.

    return {
        storefront,
        loading,
        saving,
        updateDraftConfig,
        publish,
        revertToPublished,
        refetch: fetchStorefront
    };
};
