-- Create profiles table for additional user information
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = user_id);

-- Create storefronts table with draft and published configurations
CREATE TABLE public.storefronts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'My Store',
  slug TEXT NOT NULL UNIQUE,
  draft_config JSONB NOT NULL DEFAULT '{
    "theme": {
      "colors": {
        "primary": "222.2 47.4% 11.2%",
        "secondary": "210 40% 96.1%",
        "background": "0 0% 100%",
        "foreground": "222.2 84% 4.9%",
        "accent": "210 40% 96.1%"
      },
      "typography": {
        "fontFamily": "system",
        "scale": "default"
      },
      "radius": "0.5rem",
      "mode": "light"
    },
    "sections": []
  }'::jsonb,
  published_config JSONB,
  is_published BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on storefronts
ALTER TABLE public.storefronts ENABLE ROW LEVEL SECURITY;

-- Storefront policies for owners
CREATE POLICY "Users can view their own storefronts" 
  ON public.storefronts FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own storefronts" 
  ON public.storefronts FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own storefronts" 
  ON public.storefronts FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own storefronts" 
  ON public.storefronts FOR DELETE 
  USING (auth.uid() = user_id);

-- Public can view published storefronts (for the public store pages)
CREATE POLICY "Anyone can view published storefronts" 
  ON public.storefronts FOR SELECT 
  USING (is_published = true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_storefronts_updated_at
  BEFORE UPDATE ON public.storefronts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to generate unique slug
CREATE OR REPLACE FUNCTION public.generate_unique_slug()
RETURNS TRIGGER AS $$
DECLARE
  base_slug TEXT;
  new_slug TEXT;
  counter INTEGER := 0;
BEGIN
  -- Generate base slug from store name or random
  base_slug := lower(regexp_replace(COALESCE(NEW.name, 'store'), '[^a-zA-Z0-9]+', '-', 'g'));
  base_slug := trim(both '-' from base_slug);
  
  -- If empty, use random
  IF base_slug = '' THEN
    base_slug := 'store';
  END IF;
  
  new_slug := base_slug;
  
  -- Check for uniqueness and add suffix if needed
  WHILE EXISTS (SELECT 1 FROM public.storefronts WHERE slug = new_slug AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000'::uuid)) LOOP
    counter := counter + 1;
    new_slug := base_slug || '-' || counter;
  END LOOP;
  
  NEW.slug := new_slug;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger to auto-generate slug on insert
CREATE TRIGGER generate_storefront_slug
  BEFORE INSERT ON public.storefronts
  FOR EACH ROW
  WHEN (NEW.slug IS NULL OR NEW.slug = '')
  EXECUTE FUNCTION public.generate_unique_slug();

-- Create function to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for auto-creating profile
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create storage bucket for storefront assets
INSERT INTO storage.buckets (id, name, public) VALUES ('storefront-assets', 'storefront-assets', true);

-- Storage policies for storefront assets
CREATE POLICY "Authenticated users can upload storefront assets"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'storefront-assets' AND auth.role() = 'authenticated');

CREATE POLICY "Anyone can view storefront assets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'storefront-assets');

CREATE POLICY "Users can update their own storefront assets"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'storefront-assets' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own storefront assets"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'storefront-assets' AND auth.uid()::text = (storage.foldername(name))[1]);