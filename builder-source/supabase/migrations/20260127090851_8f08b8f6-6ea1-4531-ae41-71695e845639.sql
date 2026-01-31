-- Create storage policies for storefront-assets bucket
-- Allow authenticated users to upload files to their own folder
CREATE POLICY "Users can upload their own assets"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'storefront-assets' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to update their own files
CREATE POLICY "Users can update their own assets"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'storefront-assets' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to delete their own files
CREATE POLICY "Users can delete their own assets"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'storefront-assets' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow public read access (bucket is already public)
CREATE POLICY "Public read access for storefront assets"
ON storage.objects FOR SELECT
USING (bucket_id = 'storefront-assets');