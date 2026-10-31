-- ==============================================================================
-- GUPTA REFRACTORIES - SUPABASE DATABASE SCHEMA & INITIAL SEED
-- ==============================================================================
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
-- This creates all tables, public policies, and seeds default catalog data.

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  blurb TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category_slug TEXT NOT NULL,
  category_name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price NUMERIC,
  unit TEXT,
  image_url TEXT,
  badge TEXT,
  color TEXT,
  size TEXT,
  finish TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. QUOTE REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  delivery_location TEXT,
  notes TEXT,
  cart_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. TESTIMONIALS TABLE
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  quote TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. GALLERY TABLE
CREATE TABLE IF NOT EXISTS public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. PARTNERS TABLE
CREATE TABLE IF NOT EXISTS public.partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read display items
CREATE POLICY "Public categories are viewable by everyone" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public products are viewable by everyone" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public testimonials are viewable by everyone" ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Public gallery is viewable by everyone" ON public.gallery FOR SELECT USING (true);
CREATE POLICY "Public partners are viewable by everyone" ON public.partners FOR SELECT USING (true);

-- Allow prospective clients to submit quote requests
CREATE POLICY "Anyone can submit a quote request" ON public.quotes FOR INSERT WITH CHECK (true);

-- Allow authenticated admins to do everything
CREATE POLICY "Authenticated users can manage categories" ON public.categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage products" ON public.products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage quotes" ON public.quotes FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage testimonials" ON public.testimonials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage gallery" ON public.gallery FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can manage partners" ON public.partners FOR ALL USING (auth.role() = 'authenticated');

-- ==============================================================================
-- SEED DEFAULT CATEGORIES
-- ==============================================================================
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('tiles', 'Tiles', 'Large-format porcelain and vitrified surfaces, specified for homes and institutions alike.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('sanitaryware', 'Sanitaryware & CP Fittings', 'Italian-designed ceramics and precision-machined fittings, built for a lifetime of daily use.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('refractories', 'Refractories', 'The craft we began with — linings and shapes engineered to hold their form at temperature.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('water-tanks', 'Water Tanks', 'UV-stabilised storage in every capacity, delivered across Bundelkhand.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('boards', 'Hilux & Hicem Boards', 'Calcium silicate and fibre cement boards for cladding, ceilings and dry-wall partitions.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('ac-sheets', 'AC Sheets', 'Durable corrugated roofing for industrial sheds, warehouses and rural infrastructure.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('stone', 'Kota Stone & Granite', 'Hand-selected slabs, cut and finished for flooring, staircases and elevations.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('pipes', 'SWG & CI Pipes', 'Sanitary and cast iron pipework sized for institutional and municipal projects.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('paints', 'Paints', 'The full interior and exterior range, with shade guidance from our Jhansi counter.')
  ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.categories (slug, name, blurb) VALUES
  ('cement', 'Cement & Putty', 'White cement, wall putty and grey cement stocked in depth, ready for site schedules.')
  ON CONFLICT (slug) DO NOTHING;
