
# Complete "Coming Soon" Features Implementation

## Overview
Transform all placeholder admin pages into fully functional systems: Orders Management, Customer Management, Marketing Tools, and Analytics Dashboard. This establishes the complete e-commerce admin experience.

---

## Phase 1: Order Management System

### Database Schema

```text
orders
├── id (uuid, PK)
├── storefront_id (uuid, FK)
├── order_number (text, unique) - e.g., "ORD-2024-0001"
├── customer_id (uuid, FK to customers)
├── customer_email, customer_name, customer_phone
├── status (pending, confirmed, processing, shipped, delivered, cancelled, refunded)
├── payment_status (pending, paid, failed, refunded)
├── payment_method (cod, card, bank_transfer)
├── subtotal, shipping_cost, tax_amount, discount_amount, total
├── shipping_address (jsonb)
├── billing_address (jsonb)
├── notes, internal_notes
├── shipped_at, delivered_at
├── created_at, updated_at

order_items
├── id, order_id (FK), product_id (FK), variant_id (FK)
├── product_name, variant_name, sku
├── quantity, unit_price, total_price
├── product_snapshot (jsonb - frozen product data)

order_timeline
├── id, order_id (FK)
├── event_type (created, confirmed, shipped, delivered, note_added, status_changed)
├── description, metadata (jsonb)
├── created_by, created_at
```

### Admin Interface: `AdminOrders.tsx`

**Features:**
- Order list with status filters (All, Pending, Processing, Shipped, Delivered, Cancelled)
- Search by order number, customer name, email
- Date range filter
- Bulk actions (mark shipped, print labels, export)
- Order detail slide-over panel

**Order Detail View:**
- Customer information card
- Order items table with product thumbnails
- Order timeline/activity log
- Status update controls
- Add internal notes
- Print invoice/packing slip

### New Components

| File | Description |
|------|-------------|
| `src/components/orders/OrderList.tsx` | Data table with filters |
| `src/components/orders/OrderDetail.tsx` | Full order view panel |
| `src/components/orders/OrderTimeline.tsx` | Activity history |
| `src/components/orders/OrderStatusBadge.tsx` | Color-coded status |
| `src/components/orders/OrderActions.tsx` | Status change buttons |
| `src/hooks/useOrders.ts` | Order CRUD operations |

---

## Phase 2: Customer Management System

### Database Schema

```text
customers
├── id (uuid, PK)
├── storefront_id (uuid, FK)
├── email (unique per storefront), phone
├── first_name, last_name
├── avatar_url
├── default_address (jsonb)
├── addresses (jsonb array)
├── notes
├── tags (text[])
├── accepts_marketing (boolean)
├── total_orders, total_spent
├── last_order_at
├── created_at, updated_at

customer_addresses
├── id, customer_id (FK)
├── label (Home, Work, etc.)
├── street, city, state, postal_code, country
├── is_default
```

### Admin Interface: `AdminCustomers.tsx`

**Features:**
- Customer list with search (name, email, phone)
- Filter by tag, total spent, order count
- Sortable columns (name, orders, spent, last order)
- Customer profile detail view
- Add/edit customer modal
- View order history

**Customer Detail View:**
- Profile information with edit
- Address book management
- Order history table
- Customer notes
- Tags for segmentation
- Marketing preferences

### New Components

| File | Description |
|------|-------------|
| `src/components/customers/CustomerList.tsx` | Data table |
| `src/components/customers/CustomerDetail.tsx` | Profile view |
| `src/components/customers/CustomerForm.tsx` | Add/Edit form |
| `src/components/customers/AddressManager.tsx` | Address CRUD |
| `src/hooks/useCustomers.ts` | Customer operations |

---

## Phase 3: Marketing Tools

### Database Schema

```text
discount_codes
├── id (uuid, PK)
├── storefront_id (uuid, FK)
├── code (unique per storefront) - e.g., "SUMMER20"
├── type (percentage, fixed_amount, free_shipping)
├── value (number - 20 for 20% or 500 for 500 DZD)
├── min_purchase_amount
├── max_uses, current_uses
├── max_uses_per_customer
├── applies_to (all, specific_products, specific_collections)
├── product_ids (uuid[]), collection_ids (uuid[])
├── starts_at, expires_at
├── is_active
├── created_at

campaigns (future)
├── id, storefront_id
├── name, type (email, sms)
├── subject, content
├── audience_filter (jsonb)
├── scheduled_at, sent_at
├── status
```

### Admin Interface: `AdminMarketing.tsx`

**Sections:**

1. **Discount Codes**
   - List of all discount codes with usage stats
   - Create/Edit discount code modal
   - Toggle active/inactive
   - Delete with confirmation

2. **Promotions Overview** (visual cards)
   - Active discounts count
   - Total redemptions
   - Revenue impact

3. **Coming Soon Previews**
   - Email campaigns placeholder
   - SMS marketing placeholder
   - Social media integration placeholder

### New Components

| File | Description |
|------|-------------|
| `src/components/marketing/DiscountList.tsx` | Discount table |
| `src/components/marketing/DiscountForm.tsx` | Create/Edit form |
| `src/components/marketing/PromotionStats.tsx` | Overview cards |
| `src/hooks/useDiscounts.ts` | Discount CRUD |

---

## Phase 4: Analytics Dashboard

### Implementation Approach
Use existing data from products, orders, and customers to generate real-time analytics. No additional database tables needed initially.

### Admin Interface: `AdminAnalytics.tsx`

**Dashboard Sections:**

1. **Overview Cards**
   - Total Revenue (from orders)
   - Total Orders
   - Average Order Value
   - Total Customers
   - Conversion Rate placeholder

2. **Revenue Chart** (Recharts)
   - Line/bar chart showing revenue over time
   - Daily/Weekly/Monthly toggle
   - Date range picker

3. **Top Products**
   - Best-selling products table
   - Revenue per product
   - Units sold

4. **Order Status Breakdown**
   - Pie chart of order statuses
   - Pending vs Completed vs Cancelled

5. **Customer Insights**
   - New vs Returning customers
   - Top customers by spend
   - Geographic distribution (if address data exists)

6. **Recent Activity Feed**
   - Latest orders
   - New customers
   - Low stock alerts

### New Components

| File | Description |
|------|-------------|
| `src/components/analytics/RevenueChart.tsx` | Time series chart |
| `src/components/analytics/TopProductsTable.tsx` | Best sellers |
| `src/components/analytics/OrderStatusChart.tsx` | Pie/donut chart |
| `src/components/analytics/CustomerInsights.tsx` | Customer metrics |
| `src/components/analytics/StatsCard.tsx` | Metric cards |
| `src/hooks/useAnalytics.ts` | Aggregation queries |

---

## Technical Implementation Details

### Database Migration
Single migration with:
- `orders` table with RLS
- `order_items` table with RLS
- `order_timeline` table with RLS
- `customers` table with RLS
- `customer_addresses` table with RLS
- `discount_codes` table with RLS
- Indexes for performance
- Triggers for `updated_at`

### RLS Policies Pattern
```sql
-- Users can only access data for their own storefronts
CREATE POLICY "Users can manage own orders"
ON orders FOR ALL
USING (
  storefront_id IN (
    SELECT id FROM storefronts WHERE user_id = auth.uid()
  )
);
```

### Hooks Pattern
```typescript
// useOrders.ts example
export const useOrders = (storefrontId: string) => {
  return useQuery({
    queryKey: ['orders', storefrontId],
    queryFn: async () => {
      const { data } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('storefront_id', storefrontId)
        .order('created_at', { ascending: false });
      return data;
    }
  });
};
```

---

## Files Summary

### New Files to Create

| Category | Files |
|----------|-------|
| **Orders** | `OrderList.tsx`, `OrderDetail.tsx`, `OrderTimeline.tsx`, `OrderStatusBadge.tsx`, `useOrders.ts` |
| **Customers** | `CustomerList.tsx`, `CustomerDetail.tsx`, `CustomerForm.tsx`, `AddressManager.tsx`, `useCustomers.ts` |
| **Marketing** | `DiscountList.tsx`, `DiscountForm.tsx`, `PromotionStats.tsx`, `useDiscounts.ts` |
| **Analytics** | `RevenueChart.tsx`, `TopProductsTable.tsx`, `OrderStatusChart.tsx`, `StatsCard.tsx`, `useAnalytics.ts` |

### Files to Modify

| File | Changes |
|------|---------|
| `AdminOrders.tsx` | Complete rewrite with full functionality |
| `AdminCustomers.tsx` | Complete rewrite with full functionality |
| `AdminMarketing.tsx` | Complete rewrite with discount management |
| `AdminAnalytics.tsx` | Complete rewrite with charts and metrics |
| `AdminDashboard.tsx` | Connect to real data from new hooks |

---

## Implementation Priority

1. **Database Migration** - Create all tables first
2. **Orders System** - Core e-commerce functionality
3. **Customers System** - Required for orders context
4. **Marketing/Discounts** - Revenue optimization
5. **Analytics Dashboard** - Performance insights
6. **Dashboard Integration** - Real stats on AdminDashboard

---

## Expected Outcome

After implementation:
- Full order lifecycle management (create, process, ship, deliver)
- Customer CRM with order history and segmentation
- Discount code system with usage tracking
- Real-time analytics with charts and insights
- Dashboard showing actual store metrics

This completes the admin experience, making the platform production-ready for e-commerce operations.
