-- =============================================
-- ORDERS MANAGEMENT SYSTEM
-- =============================================

-- Orders table
CREATE TABLE public.orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  storefront_id UUID NOT NULL REFERENCES public.storefronts(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL,
  customer_id UUID,
  customer_email TEXT,
  customer_name TEXT,
  customer_phone TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  payment_method TEXT CHECK (payment_method IN ('cod', 'card', 'bank_transfer')),
  subtotal NUMERIC NOT NULL DEFAULT 0,
  shipping_cost NUMERIC NOT NULL DEFAULT 0,
  tax_amount NUMERIC NOT NULL DEFAULT 0,
  discount_amount NUMERIC NOT NULL DEFAULT 0,
  total NUMERIC NOT NULL DEFAULT 0,
  shipping_address JSONB,
  billing_address JSONB,
  notes TEXT,
  internal_notes TEXT,
  shipped_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(storefront_id, order_number)
);

-- Order items table
CREATE TABLE public.order_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  variant_id UUID REFERENCES public.product_variants(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  variant_name TEXT,
  sku TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price NUMERIC NOT NULL DEFAULT 0,
  total_price NUMERIC NOT NULL DEFAULT 0,
  product_snapshot JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Order timeline table
CREATE TABLE public.order_timeline (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('created', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded', 'note_added', 'status_changed', 'payment_received')),
  description TEXT NOT NULL,
  metadata JSONB,
  created_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- =============================================
-- CUSTOMER MANAGEMENT SYSTEM
-- =============================================

-- Customers table
CREATE TABLE public.customers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  storefront_id UUID NOT NULL REFERENCES public.storefronts(id) ON DELETE CASCADE,
  email TEXT,
  phone TEXT,
  first_name TEXT,
  last_name TEXT,
  avatar_url TEXT,
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  accepts_marketing BOOLEAN DEFAULT false,
  total_orders INTEGER DEFAULT 0,
  total_spent NUMERIC DEFAULT 0,
  last_order_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(storefront_id, email)
);

-- Customer addresses table
CREATE TABLE public.customer_addresses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  label TEXT DEFAULT 'Home',
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  street TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT DEFAULT 'Algeria',
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- =============================================
-- MARKETING / DISCOUNT CODES
-- =============================================

CREATE TABLE public.discount_codes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  storefront_id UUID NOT NULL REFERENCES public.storefronts(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('percentage', 'fixed_amount', 'free_shipping')),
  value NUMERIC NOT NULL DEFAULT 0,
  min_purchase_amount NUMERIC DEFAULT 0,
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  max_uses_per_customer INTEGER DEFAULT 1,
  applies_to TEXT DEFAULT 'all' CHECK (applies_to IN ('all', 'specific_products', 'specific_collections')),
  product_ids UUID[] DEFAULT '{}',
  collection_ids UUID[] DEFAULT '{}',
  starts_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(storefront_id, code)
);

-- Add customer_id foreign key to orders
ALTER TABLE public.orders 
ADD CONSTRAINT orders_customer_id_fkey 
FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL;

-- =============================================
-- INDEXES
-- =============================================

CREATE INDEX idx_orders_storefront ON public.orders(storefront_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_customer ON public.orders(customer_id);
CREATE INDEX idx_orders_created ON public.orders(created_at DESC);
CREATE INDEX idx_order_items_order ON public.order_items(order_id);
CREATE INDEX idx_order_timeline_order ON public.order_timeline(order_id);
CREATE INDEX idx_customers_storefront ON public.customers(storefront_id);
CREATE INDEX idx_customers_email ON public.customers(email);
CREATE INDEX idx_customer_addresses_customer ON public.customer_addresses(customer_id);
CREATE INDEX idx_discount_codes_storefront ON public.discount_codes(storefront_id);
CREATE INDEX idx_discount_codes_code ON public.discount_codes(code);

-- =============================================
-- TRIGGERS
-- =============================================

CREATE TRIGGER update_orders_updated_at
BEFORE UPDATE ON public.orders
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_customers_updated_at
BEFORE UPDATE ON public.customers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_customer_addresses_updated_at
BEFORE UPDATE ON public.customer_addresses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_discount_codes_updated_at
BEFORE UPDATE ON public.discount_codes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.discount_codes ENABLE ROW LEVEL SECURITY;

-- Orders policies
CREATE POLICY "Users can view their own orders"
ON public.orders FOR SELECT
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can insert their own orders"
ON public.orders FOR INSERT
WITH CHECK (user_owns_storefront(storefront_id));

CREATE POLICY "Users can update their own orders"
ON public.orders FOR UPDATE
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can delete their own orders"
ON public.orders FOR DELETE
USING (user_owns_storefront(storefront_id));

-- Order items policies
CREATE POLICY "Users can view their own order items"
ON public.order_items FOR SELECT
USING (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can insert their own order items"
ON public.order_items FOR INSERT
WITH CHECK (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can update their own order items"
ON public.order_items FOR UPDATE
USING (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can delete their own order items"
ON public.order_items FOR DELETE
USING (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

-- Order timeline policies
CREATE POLICY "Users can view their own order timeline"
ON public.order_timeline FOR SELECT
USING (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can insert their own order timeline"
ON public.order_timeline FOR INSERT
WITH CHECK (order_id IN (SELECT id FROM public.orders WHERE user_owns_storefront(storefront_id)));

-- Customers policies
CREATE POLICY "Users can view their own customers"
ON public.customers FOR SELECT
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can insert their own customers"
ON public.customers FOR INSERT
WITH CHECK (user_owns_storefront(storefront_id));

CREATE POLICY "Users can update their own customers"
ON public.customers FOR UPDATE
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can delete their own customers"
ON public.customers FOR DELETE
USING (user_owns_storefront(storefront_id));

-- Customer addresses policies
CREATE POLICY "Users can view their own customer addresses"
ON public.customer_addresses FOR SELECT
USING (customer_id IN (SELECT id FROM public.customers WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can insert their own customer addresses"
ON public.customer_addresses FOR INSERT
WITH CHECK (customer_id IN (SELECT id FROM public.customers WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can update their own customer addresses"
ON public.customer_addresses FOR UPDATE
USING (customer_id IN (SELECT id FROM public.customers WHERE user_owns_storefront(storefront_id)));

CREATE POLICY "Users can delete their own customer addresses"
ON public.customer_addresses FOR DELETE
USING (customer_id IN (SELECT id FROM public.customers WHERE user_owns_storefront(storefront_id)));

-- Discount codes policies
CREATE POLICY "Users can view their own discount codes"
ON public.discount_codes FOR SELECT
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can insert their own discount codes"
ON public.discount_codes FOR INSERT
WITH CHECK (user_owns_storefront(storefront_id));

CREATE POLICY "Users can update their own discount codes"
ON public.discount_codes FOR UPDATE
USING (user_owns_storefront(storefront_id));

CREATE POLICY "Users can delete their own discount codes"
ON public.discount_codes FOR DELETE
USING (user_owns_storefront(storefront_id));