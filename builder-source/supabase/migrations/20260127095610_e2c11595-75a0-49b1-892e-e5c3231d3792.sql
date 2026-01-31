-- Extend storefronts table with new columns
ALTER TABLE public.storefronts 
ADD COLUMN IF NOT EXISTS business_name TEXT,
ADD COLUMN IF NOT EXISTS subdomain TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS custom_domain TEXT,
ADD COLUMN IF NOT EXISTS tagline TEXT,
ADD COLUMN IF NOT EXISTS template_id TEXT,
ADD COLUMN IF NOT EXISTS primary_language TEXT DEFAULT 'ar',
ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'DZD',
ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'Africa/Algiers',
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active',
ADD COLUMN IF NOT EXISTS setup_completed BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS logo_url TEXT;

-- Create storefront_settings table
CREATE TABLE IF NOT EXISTS public.storefront_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storefront_id UUID REFERENCES public.storefronts(id) ON DELETE CASCADE NOT NULL,
  settings_type TEXT NOT NULL,
  settings_data JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(storefront_id, settings_type)
);

-- Create storefront_pages table
CREATE TABLE IF NOT EXISTS public.storefront_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storefront_id UUID REFERENCES public.storefronts(id) ON DELETE CASCADE NOT NULL,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  page_type TEXT DEFAULT 'custom',
  content JSONB DEFAULT '{}'::jsonb,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT,
  is_published BOOLEAN DEFAULT false,
  publish_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(storefront_id, slug)
);

-- Create storefront_themes table
CREATE TABLE IF NOT EXISTS public.storefront_themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storefront_id UUID REFERENCES public.storefronts(id) ON DELETE CASCADE NOT NULL UNIQUE,
  template_id TEXT,
  customizations JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on new tables
ALTER TABLE public.storefront_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.storefront_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.storefront_themes ENABLE ROW LEVEL SECURITY;

-- RLS Policies for storefront_settings
CREATE POLICY "Users can view their own storefront settings"
ON public.storefront_settings FOR SELECT
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can insert their own storefront settings"
ON public.storefront_settings FOR INSERT
WITH CHECK (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can update their own storefront settings"
ON public.storefront_settings FOR UPDATE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can delete their own storefront settings"
ON public.storefront_settings FOR DELETE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

-- RLS Policies for storefront_pages
CREATE POLICY "Users can view their own storefront pages"
ON public.storefront_pages FOR SELECT
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Anyone can view published storefront pages"
ON public.storefront_pages FOR SELECT
USING (
  is_published = true AND
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE is_published = true
  )
);

CREATE POLICY "Users can insert their own storefront pages"
ON public.storefront_pages FOR INSERT
WITH CHECK (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can update their own storefront pages"
ON public.storefront_pages FOR UPDATE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can delete their own storefront pages"
ON public.storefront_pages FOR DELETE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

-- RLS Policies for storefront_themes
CREATE POLICY "Users can view their own storefront themes"
ON public.storefront_themes FOR SELECT
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Anyone can view published storefront themes"
ON public.storefront_themes FOR SELECT
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE is_published = true
  )
);

CREATE POLICY "Users can insert their own storefront themes"
ON public.storefront_themes FOR INSERT
WITH CHECK (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can update their own storefront themes"
ON public.storefront_themes FOR UPDATE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can delete their own storefront themes"
ON public.storefront_themes FOR DELETE
USING (
  storefront_id IN (
    SELECT id FROM public.storefronts WHERE user_id = auth.uid()
  )
);

-- Create triggers for updated_at
CREATE TRIGGER update_storefront_settings_updated_at
BEFORE UPDATE ON public.storefront_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_storefront_pages_updated_at
BEFORE UPDATE ON public.storefront_pages
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_storefront_themes_updated_at
BEFORE UPDATE ON public.storefront_themes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();