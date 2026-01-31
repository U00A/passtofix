"use client";

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import CategoryBadge from '@/components/ui/CategoryBadge';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect, useState } from 'react';
import { 
  Smartphone, 
  Laptop, 
  Home, 
  Gamepad2, 
  Zap, 
  Wrench, 
  Volume2, 
  MoreHorizontal,
  LayoutGrid
} from 'lucide-react';

// Props definition
interface MarketplaceFiltersProps {
  categories: {
    id: string;
    name: string;
    slug: string;
    icon: string | null;
    _count: { marketplaceItems: number };
  }[];
  wilayas: {
    id: number;
    name: string;
  }[];
  totalCount: number;
}

const conditions = [
  { name: 'New', value: 'NEW' },
  { name: 'Like New', value: 'LIKE_NEW' },
  { name: 'Good', value: 'GOOD' },
  { name: 'Fair', value: 'FAIR' },
  { name: 'For Parts', value: 'FOR_PARTS' },
];

const getCategoryIcon = (slug: string) => {
  switch (slug) {
    case 'mobile-devices': return <Smartphone size={16} />;
    case 'computers': return <Laptop size={16} />;
    case 'home-appliances': return <Home size={16} />;
    case 'entertainment': return <Gamepad2 size={16} />;
    case 'power-charging': return <Zap size={16} />;
    case 'tools': return <Wrench size={16} />;
    case 'audio': return <Volume2 size={16} />;
    default: return <MoreHorizontal size={16} />;
  }
};

export default function MarketplaceFilters({ categories, wilayas, totalCount }: MarketplaceFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Local state for inputs
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  
  // Debounce price updates
  const debouncedMinPrice = useDebounce(minPrice, 500);
  const debouncedMaxPrice = useDebounce(maxPrice, 500);

  // Sync Price to URL
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedMinPrice) params.set('minPrice', debouncedMinPrice);
    else params.delete('minPrice');
    
    if (debouncedMaxPrice) params.set('maxPrice', debouncedMaxPrice);
    else params.delete('maxPrice');

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [debouncedMinPrice, debouncedMaxPrice, router, pathname, searchParams]);

  const handleCategoryChange = (categoryId?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (categoryId) params.set('category', categoryId);
    else params.delete('category');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleConditionChange = (condition: string, checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll('condition');
    let newConditions;

    if (checked) {
      newConditions = [...current, condition];
    } else {
      newConditions = current.filter(c => c !== condition);
    }

    params.delete('condition');
    newConditions.forEach(c => params.append('condition', c));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleLocationChange = (wilayaId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (wilayaId) params.set('wilaya', wilayaId);
    else params.delete('wilaya');
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const currentCategory = searchParams.get('category');
  const currentConditions = searchParams.getAll('condition');
  const currentWilaya = searchParams.get('wilaya') || '';

  return (
    <>
      {/* Categories */}
      <div className="mb-8 pb-8 border-b border-border/50">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Categories</h3>
        <div className="flex flex-col gap-2">
          <button onClick={() => handleCategoryChange(undefined)} className="block w-full text-left group/sidebar">
            <CategoryBadge 
              name="All" 
              icon={<LayoutGrid size={16} />}
              count={totalCount} 
              variant="menu" 
              isActive={!currentCategory} 
              size="sm"
            />
          </button>
          {categories.map((category) => (
            <button key={category.id} onClick={() => handleCategoryChange(category.id)} className="block w-full text-left group/sidebar">
              <CategoryBadge
                name={category.name}
                icon={getCategoryIcon(category.slug)}
                count={category._count.marketplaceItems}
                variant="menu"
                isActive={currentCategory === category.id}
                size="sm"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8 pb-8 border-b border-border/50">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Price Range (DA)</h3>
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            placeholder="Min" 
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="flex-1 w-full px-3 py-2 text-sm bg-secondary/30 border border-border/50 rounded-md text-foreground focus:border-primary focus:bg-background outline-none transition-all" 
          />
          <span className="text-muted-foreground">-</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="flex-1 w-full px-3 py-2 text-sm bg-secondary/30 border border-border/50 rounded-md text-foreground focus:border-primary focus:bg-background outline-none transition-all" 
          />
        </div>
      </div>

      {/* Condition */}
      <div className="mb-8 pb-8 border-b border-border/50">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Condition</h3>
        <div className="flex flex-col gap-3">
          {conditions.map((condition) => (
            <label key={condition.value} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors group">
              <input 
                type="checkbox" 
                checked={currentConditions.includes(condition.value)}
                onChange={(e) => handleConditionChange(condition.value, e.target.checked)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20 bg-secondary/30" 
              />
              <span className="group-hover:text-primary transition-colors">{condition.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="mb-8 pb-8 border-b border-border/50 last:border-0 last:mb-0 last:pb-0">
        <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Location</h3>
        <select 
          value={currentWilaya}
          onChange={(e) => handleLocationChange(e.target.value)}
          className="w-full px-3 py-2 text-sm bg-secondary/30 border border-border/50 rounded-md text-foreground cursor-pointer hover:border-input transition-all outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="">All Wilayas</option>
          {wilayas.map((wilaya) => (
            <option key={wilaya.id} value={wilaya.id}>
              {wilaya.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}
