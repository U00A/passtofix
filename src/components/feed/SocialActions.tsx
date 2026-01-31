'use client';

import { useState, useEffect } from 'react';
import { Heart, Bookmark, Share2, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

interface SocialActionsProps {
  contentType: 'problem' | 'marketplace';
  contentId: string;
}

export function SocialActions({ contentType, contentId }: SocialActionsProps) {
  const [interactions, setInteractions] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);

  // Fetch existing interactions
  useEffect(() => {
    async function fetchInteractions() {
      try {
        const response = await fetch(
          `/api/feed/interaction?contentType=${contentType}&contentId=${contentId}`
        );
        if (response.ok) {
          const data = await response.json();
          setInteractions(data);
        }
      } catch (error) {
        console.error('Failed to fetch interactions:', error);
      }
    }

    fetchInteractions();
  }, [contentType, contentId]);

  const handleInteraction = async (type: 'like' | 'bookmark' | 'share' | 'hide') => {
    if (isLoading) return;

    // Handle share separately
    if (type === 'share') {
      const url = `${window.location.origin}/${contentType === 'problem' ? 'problems' : 'marketplace'}/${contentId}`;
      try {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard!');
      } catch (error) {
        toast.error('Failed to copy link');
      }
      return;
    }

    setIsLoading(true);
    const isActive = interactions[type];
    const action = isActive ? 'remove' : 'add';

    try {
      const response = await fetch('/api/feed/interaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          contentType,
          contentId,
          action
        })
      });

      if (response.ok) {
        setInteractions(prev => ({
          ...prev,
          [type]: !isActive
        }));
        
        if (type === 'like') {
          toast.success(isActive ? 'Unliked' : 'Liked!');
        } else if (type === 'bookmark') {
          toast.success(isActive ? 'Removed from bookmarks' : 'Bookmarked!');
        } else if (type === 'hide') {
          toast.success('Content hidden');
        }
      } else {
        toast.error('Action failed');
      }
    } catch (error) {
      console.error('Interaction error:', error);
      toast.error('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        {/* Like Button */}
        <button
          onClick={() => handleInteraction('like')}
          disabled={isLoading}
          className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
            interactions.like
              ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Heart className={`w-5 h-5 ${interactions.like ? 'fill-current' : ''}`} />
          <span className="text-sm font-medium">Like</span>
        </button>

        {/* Bookmark Button */}
        <button
          onClick={() => handleInteraction('bookmark')}
          disabled={isLoading}
          className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
            interactions.bookmark
              ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${interactions.bookmark ? 'fill-current' : ''}`} />
          <span className="text-sm font-medium">Save</span>
        </button>

        {/* Share Button */}
        <button
          onClick={() => handleInteraction('share')}
          className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
        >
          <Share2 className="w-5 h-5" />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>

      {/* Hide Button */}
      <button
        onClick={() => handleInteraction('hide')}
        disabled={isLoading}
        className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors"
      >
        <EyeOff className="w-4 h-4" />
      </button>
    </div>
  );
}
