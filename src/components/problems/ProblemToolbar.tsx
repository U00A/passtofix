"use client";

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback, useEffect, useState, useTransition } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

export default function ProblemToolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Initialize state with URL params
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(search, 300);

  // Sync state with URL when debounced value changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (debouncedSearch) {
      params.set('q', debouncedSearch);
    } else {
      params.delete('q');
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }, [debouncedSearch, router, pathname, searchParams]);

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-neutral-900/50 border border-white/10 rounded-xl backdrop-blur-sm">
      <div className="relative flex-1 max-w-[400px]">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-10 py-2 text-sm bg-black/50 border border-white/10 rounded-lg focus:border-white/30 text-white placeholder-neutral-600 outline-none transition-all font-mono"
          placeholder="Search problems..."
        />
        {isPending && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <svg className="animate-spin h-4 w-4 text-white/50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <select 
          value={searchParams.get('sort') || 'newest'}
          onChange={(e) => handleSortChange(e.target.value)}
          className="pl-3 pr-8 py-2 text-sm bg-black/50 border border-white/10 rounded-lg cursor-pointer appearance-none focus:border-white/30 text-white outline-none"
        >
          <option value="newest">Newest</option>
          <option value="votes">Most Voted</option>
          <option value="views">Most Viewed</option>
          <option value="comments">Most Comments</option>
          <option value="unsolved">Unsolved First</option>
        </select>
      </div>
    </div>
  );
}
