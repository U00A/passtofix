'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const VisualEditor = dynamic(
  () => import('@/components/builder/VisualEditor'),
  {
    loading: () => (
      <div className="h-screen flex items-center justify-center">
        <div className="space-y-4 w-full max-w-4xl p-8">
          <Skeleton className="h-12 w-full" />
          <div className="grid grid-cols-3 gap-4">
            <Skeleton className="h-96" />
            <Skeleton className="h-96 col-span-2" />
          </div>
        </div>
      </div>
    ),
    ssr: false
  }
);

export default function VisualEditorWrapper() {
  return <VisualEditor />;
}
