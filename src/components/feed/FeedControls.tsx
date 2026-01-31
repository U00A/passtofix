'use client';

import { useState } from 'react';
import { FeedFilters } from '@/lib/feed/enhanced-algorithm';
import { Filter, SlidersHorizontal, TrendingUp } from 'lucide-react';

interface FeedControlsProps {
  currentFilters: FeedFilters;
  onFiltersChange: (filters: FeedFilters) => void;
}

export function FeedControls({ currentFilters, onFiltersChange }: FeedControlsProps) {
  const [showFilters, setShowFilters] = useState(false);

  const handleContentTypeChange = (contentType: 'all' | 'problems' | 'marketplace') => {
    onFiltersChange({ ...currentFilters, contentType });
  };

  const handleSortChange = (sortBy: 'newest' | 'popular' | 'trending' | undefined) => {
    onFiltersChange({ ...currentFilters, sortBy });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
      {/* Tabs for Content Type */}
      <div className="flex items-center space-x-2 mb-4">
        <button
          onClick={() => handleContentTypeChange('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilters.contentType === 'all' || !currentFilters.contentType
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          All
        </button>
        <button
          onClick={() => handleContentTypeChange('problems')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilters.contentType === 'problems'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          Problems
        </button>
        <button
          onClick={() => handleContentTypeChange('marketplace')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            currentFilters.contentType === 'marketplace'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          Marketplace
        </button>
      </div>

      {/* Sort and Filter Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={currentFilters.sortBy || ''}
              onChange={(e) => handleSortChange(e.target.value as any || undefined)}
              className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
            >
              <option value="">Smart Feed</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
              <option value="trending">Trending</option>
            </select>
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          {/* Trending Indicator */}
          {currentFilters.sortBy === 'trending' && (
            <div className="flex items-center space-x-1 px-3 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Trending Now</span>
            </div>
          )}
        </div>

        {/* Advanced Filters Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filters</span>
          {(currentFilters.categories?.length || currentFilters.wilayas?.length) && (
            <span className="px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
              {(currentFilters.categories?.length || 0) + (currentFilters.wilayas?.length || 0)}
            </span>
          )}
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Categories
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Category filtering coming soon
              </p>
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Location
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Location filtering coming soon
              </p>
            </div>

            {/* Price Range (for marketplace) */}
            {(currentFilters.contentType === 'all' || currentFilters.contentType === 'marketplace') && (
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Price Range
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    placeholder="Min (DA)"
                    value={currentFilters.minPrice || ''}
                    onChange={(e) => onFiltersChange({
                      ...currentFilters,
                      minPrice: e.target.value ? parseInt(e.target.value) : undefined
                    })}
                    className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg border-0 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">to</span>
                  <input
                    type="number"
                    placeholder="Max (DA)"
                    value={currentFilters.maxPrice || ''}
                    onChange={(e) => onFiltersChange({
                      ...currentFilters,
                      maxPrice: e.target.value ? parseInt(e.target.value) : undefined
                    })}
                    className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg border-0 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {(currentFilters.minPrice || currentFilters.maxPrice || currentFilters.categories?.length || currentFilters.wilayas?.length) && (
            <button
              onClick={() => onFiltersChange({ contentType: currentFilters.contentType, sortBy: currentFilters.sortBy })}
              className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
