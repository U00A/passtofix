"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';

interface HTMLBlockProps {
  html: string;
  sandbox?: boolean;
}

const HTMLBlock = ({ data }: { data: HTMLBlockProps }) => {
  if (data.sandbox) {
    // Sandboxed mode - use iframe
    return (
      <div className="w-full py-8">
        <div className="container mx-auto px-4">
          <iframe
            srcDoc={data.html}
            className="w-full min-h-[400px] border rounded-lg"
            sandbox="allow-scripts allow-same-origin"
            title="Custom HTML Content"
          />
        </div>
      </div>
    );
  }

  // Non-sandboxed mode - direct HTML injection (use with caution)
  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        {/* Warning banner for non-sandboxed HTML */}
        <div className="mb-4 p-3 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-lg flex items-center gap-2 text-sm">
          <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-500" />
          <span className="text-yellow-800 dark:text-yellow-200">
            Custom HTML block - Content is not sandboxed
          </span>
        </div>
        
        <div 
          className="custom-html-content"
          dangerouslySetInnerHTML={{ __html: data.html }}
        />
      </div>
    </div>
  );
};

export default HTMLBlock;
