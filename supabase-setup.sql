-- ============================================
-- AchadosUSA - Supabase Setup
-- Run this in the Supabase SQL Editor
-- ============================================

-- 1. Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT,
  condition TEXT CHECK (condition IN ('new', 'used')) NOT NULL DEFAULT 'used',
  image1 TEXT,
  image2 TEXT,
  image3 TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- 3. Public can read all products
CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  USING (true);

-- 4. Only authenticated users (admins) can insert/update/delete
CREATE POLICY "Admins can insert products"
  ON products FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admins can update products"
  ON products FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can delete products"
  ON products FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- STORAGE SETUP (do this in Supabase Dashboard)
-- ============================================
-- 1. Go to Storage → Create new bucket
-- 2. Name: product-images
-- 3. Public bucket: YES
-- 4. Add the following storage policy:

-- Allow public to view images
-- INSERT → authenticated only
-- SELECT → public

-- Or run these policies:
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- ============================================
-- ADMIN USER
-- ============================================
-- Create your admin account via:
-- Supabase Dashboard → Authentication → Users → Invite user
-- Or use the signup form and then confirm via dashboard
