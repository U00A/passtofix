import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { WizardProgress } from '@/components/wizard/WizardProgress';
import { Step1TemplateGallery } from '@/components/wizard/Step1TemplateGallery';
import { Step2BusinessInfo } from '@/components/wizard/Step2BusinessInfo';
import { Step3DomainSetup } from '@/components/wizard/Step3DomainSetup';
import { Step4QuickSettings } from '@/components/wizard/Step4QuickSettings';
import { GradientText } from '@/components/ui/gradient-text';
import { AnimatedBackground } from '@/components/ui/animated-background';
import {
  Template,
  BusinessInfo,
  DomainConfig,
  InitialSettings,
  defaultStorefrontConfig,
} from '@/types/storefront';
import { Store, Loader2, Sparkles } from 'lucide-react';
import type { Json } from '@/integrations/supabase/types';
import { Link } from 'react-router-dom';

const steps = [
  { title: 'Template', description: 'Choose a design' },
  { title: 'Business', description: 'Your details' },
  { title: 'Domain', description: 'Store URL' },
  { title: 'Settings', description: 'Final touches' },
];

const SetupWizard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(0);
  const [isCreating, setIsCreating] = useState(false);
  const [checkingExisting, setCheckingExisting] = useState(true);

  // Wizard Data
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    name: '',
    logo: null,
    tagline: '',
  });
  const [domainConfig, setDomainConfig] = useState<DomainConfig>({
    type: 'subdomain',
    subdomain: '',
  });
  const [settings, setSettings] = useState<InitialSettings>({
    primaryLanguage: 'ar',
    currency: 'DZD',
    timezone: 'Africa/Algiers',
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  // Check if user already has a storefront
  useEffect(() => {
    const checkExistingStorefront = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('storefronts')
          .select('id, setup_completed')
          .eq('user_id', user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          if (data.setup_completed) {
            // Already has a completed storefront, redirect to admin
            navigate('/admin/dashboard');
          } else {
            // Has incomplete storefront, could resume or restart
            // For now, just continue with wizard
          }
        }
      } catch (error) {
        console.error('Error checking storefront:', error);
      } finally {
        setCheckingExisting(false);
      }
    };

    if (user) {
      checkExistingStorefront();
    }
  }, [user, navigate]);

  const handleCreateStore = async () => {
    if (!user || !selectedTemplate) return;

    setIsCreating(true);
    try {
      // Upload logo if provided
      let logoUrl = '';
      if (businessInfo.logo) {
        const fileExt = businessInfo.logo.name.split('.').pop();
        const fileName = `${user.id}/logo.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('storefront-assets')
          .upload(fileName, businessInfo.logo, { upsert: true });

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('storefront-assets')
            .getPublicUrl(fileName);
          logoUrl = urlData.publicUrl;
        }
      }

      // Build storefront config from template
      const storefrontConfig = {
        ...(selectedTemplate.defaultConfig || defaultStorefrontConfig),
        branding: {
          logo: logoUrl,
          storeName: businessInfo.name,
        },
      };

      // Check if storefront exists
      const { data: existing } = await supabase
        .from('storefronts')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      const storefrontData = {
        name: businessInfo.name,
        business_name: businessInfo.name,
        tagline: businessInfo.tagline,
        logo_url: logoUrl,
        template_id: selectedTemplate.id,
        subdomain: domainConfig.type === 'subdomain' ? domainConfig.subdomain : null,
        custom_domain: domainConfig.type === 'custom' ? domainConfig.customDomain : null,
        primary_language: settings.primaryLanguage,
        currency: settings.currency,
        timezone: settings.timezone,
        draft_config: storefrontConfig as unknown as Json,
        setup_completed: true,
        status: 'active',
      };

      if (existing) {
        // Update existing
        const { error } = await supabase
          .from('storefronts')
          .update(storefrontData)
          .eq('id', existing.id);

        if (error) throw error;
      } else {
        // Create new
        const { error } = await supabase
          .from('storefronts')
          .insert({
            user_id: user.id,
            slug: domainConfig.subdomain || `store-${Date.now()}`,
            ...storefrontData,
          });

        if (error) throw error;
      }

      toast({
        title: 'Store Created!',
        description: 'Your storefront is ready. Let\'s customize it!',
      });

      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Error creating store:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to create store. Please try again.',
      });
    } finally {
      setIsCreating(false);
    }
  };

  if (authLoading || checkingExisting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 blur-xl opacity-50 animate-pulse" />
            <Loader2 className="relative h-12 w-12 animate-spin text-violet-600" />
          </div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <AnimatedBackground variant="gradient" className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b backdrop-blur-xl bg-background/60">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-all">
              <Store className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold">Setup Your Store</span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Sparkles className="h-3 w-3 text-violet-500" />
                <span>Step {currentStep + 1} of {steps.length}</span>
              </div>
            </div>
          </Link>
        </div>
      </header>

      {/* Wizard Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress */}
          <div className="animate-fade-up">
            <WizardProgress steps={steps} currentStep={currentStep} />
          </div>

          {/* Steps */}
          <div className="mt-8 animate-fade-up stagger-2">
            {currentStep === 0 && (
              <Step1TemplateGallery
                selectedTemplate={selectedTemplate}
                onSelect={setSelectedTemplate}
                onNext={() => setCurrentStep(1)}
              />
            )}

            {currentStep === 1 && (
              <Step2BusinessInfo
                data={businessInfo}
                onChange={setBusinessInfo}
                onNext={() => setCurrentStep(2)}
                onBack={() => setCurrentStep(0)}
              />
            )}

            {currentStep === 2 && (
              <Step3DomainSetup
                data={domainConfig}
                onChange={setDomainConfig}
                onNext={() => setCurrentStep(3)}
                onBack={() => setCurrentStep(1)}
              />
            )}

            {currentStep === 3 && (
              <Step4QuickSettings
                data={settings}
                onChange={setSettings}
                onFinish={handleCreateStore}
                onBack={() => setCurrentStep(2)}
                isLoading={isCreating}
              />
            )}
          </div>
        </div>
      </main>
    </AnimatedBackground>
  );
};

export default SetupWizard;
