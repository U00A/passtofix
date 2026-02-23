'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface Expert {
  id: string;
  name: string;
  username: string;
  image: string | null;
  bio: string;
  yearsOfExperience: number;
  hourlyRate: number;
  minimumDuration: number;
  completedConsultations: number;
  rating: number;
  reviewCount: number;
  tier: string;
  categories: Array<{
    id: string;
    name: string;
    icon: string | null;
  }>;
}

interface ExpertCardProps {
  expert: Expert;
}

function ExpertCard({ expert }: ExpertCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <Link href={`/expert/${expert.id}`} className="block group">
      <div className="bg-white/50 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/40 dark:border-zinc-800/60 rounded-2xl p-6 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300 shadow-lg shadow-zinc-200/50 dark:shadow-black/50 hover:shadow-primary/10 hover:-translate-y-1 h-full relative overflow-hidden group">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold overflow-hidden shrink-0">
            {expert.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={expert.image} alt="" className="w-full h-full object-cover" />
            ) : (
              getInitials(expert.name)
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-foreground text-lg mb-1 group-hover:text-primary transition-colors truncate">
              {expert.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>{expert.yearsOfExperience} years exp</span>
              {expert.reviewCount > 0 && (
                <>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-medium text-foreground">{expert.rating.toFixed(1)}</span>
                    <span>({expert.reviewCount})</span>
                  </div>
                </>
              )}
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-1.5">
              {expert.categories.slice(0, 2).map(cat => (
                <span key={cat.id} className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                  {cat.icon && (cat.icon.startsWith('/') || cat.icon.startsWith('http')) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cat.icon} alt="" className="w-3 h-3" />
                  ) : (
                    <span className="text-xs mr-0.5">{cat.icon}</span>
                  )}
                  {cat.name}
                </span>
              ))}
              {expert.categories.length > 2 && (
                <span className="inline-flex items-center px-2 py-0.5 bg-secondary text-muted-foreground text-xs rounded-full">
                  +{expert.categories.length - 2}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {expert.bio}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            <strong className="text-foreground">{expert.completedConsultations}</strong> consultations
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-primary">
              {expert.hourlyRate.toLocaleString()} DA/h
            </div>
            <div className="text-xs text-muted-foreground">
              Min {expert.minimumDuration} min
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface ExpertsClientProps {
  initialExperts: Expert[];
  initialTotal: number;
  categories: Array<{ id: string; name: string; icon: string | null }>;
}

export default function ExpertsClient({ initialExperts, initialTotal, categories }: ExpertsClientProps) {
  const [experts, setExperts] = useState(initialExperts);
  const [total, setTotal] = useState(initialTotal);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);

  const fetchExperts = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (categoryFilter) params.set('category', categoryFilter);
      params.set('page', page.toString());

      const res = await fetch(`/api/experts?${params}`);
      const data = await res.json();

      setExperts(data.experts || []);
      setTotal(data.pagination?.total || 0);
    } catch (error) {
      console.error('Error fetching experts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExperts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categoryFilter, page]);

  return (
    <div>
      {/* Filters */}
      <div className="bg-white/50 dark:bg-zinc-900/40 backdrop-blur-xl border border-white/40 dark:border-zinc-800/60 rounded-2xl p-6 mb-8 shadow-lg shadow-zinc-200/50 dark:shadow-black/50">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search experts..."
              className="w-full pl-10 pr-4 py-3 bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl text-foreground focus:border-primary focus:bg-white dark:focus:bg-zinc-950 outline-none transition-all shadow-sm"
            />
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
            className="px-4 py-3 bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl text-foreground focus:border-primary focus:bg-white dark:focus:bg-zinc-950 outline-none transition-all cursor-pointer shadow-sm"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          {isLoading ? 'Loading...' : `${total} expert${total !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {/* Experts Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-card border border-border rounded-xl p-6 animate-pulse">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-secondary" />
                <div className="flex-1">
                  <div className="h-6 bg-secondary rounded mb-2 w-3/4" />
                  <div className="h-4 bg-secondary rounded w-1/2" />
                </div>
              </div>
              <div className="h-4 bg-secondary rounded mb-2" />
              <div className="h-4 bg-secondary rounded w-5/6" />
            </div>
          ))}
        </div>
      ) : experts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experts.map(expert => (
            <ExpertCard key={expert.id} expert={expert} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card border border-dashed border-border rounded-xl">
          <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">No experts found</h3>
          <p className="text-muted-foreground mb-6">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => { setSearch(''); setCategoryFilter(''); setPage(1); }}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Pagination */}
      {!isLoading && total > 12 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="min-w-[44px] h-[44px] flex items-center justify-center text-sm font-medium text-muted-foreground bg-card border border-border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <span className="min-w-[44px] h-[44px] flex items-center justify-center text-sm font-medium bg-primary text-primary-foreground rounded-lg">
            {page}
          </span>

          <button
            onClick={() => setPage(p => p + 1)}
            disabled={page * 12 >= total}
            className="min-w-[44px] h-[44px] flex items-center justify-center text-sm font-medium text-muted-foreground bg-card border border-border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
