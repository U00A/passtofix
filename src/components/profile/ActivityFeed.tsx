"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, HelpCircle, Trophy, ShoppingBag, Star, AlertCircle } from 'lucide-react';

interface ActivityLog {
  id: string;
  type: string;
  targetId: string | null;
  metadata: any;
  createdAt: string;
}

export function ActivityFeed({ userId }: { userId: string }) {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await fetch(`/api/user/activity?userId=${userId}&limit=15`);
        if (res.ok) {
          const data = await res.json();
          setLogs(data);
        }
      } catch (error) {
        console.error('Failed to fetch activity logs:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchLogs();
  }, [userId]);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-gray-500 text-center flex justify-center items-center space-x-2">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span>Loading activity...</span>
        </CardContent>
      </Card>
    );
  }

  if (logs.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-gray-500 text-center flex flex-col items-center">
          <AlertCircle className="h-8 w-8 mb-3 opacity-20" />
          <p>No recent activity to show.</p>
        </CardContent>
      </Card>
    );
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'POSTED_PROBLEM': return <HelpCircle className="h-5 w-5 text-blue-500" />;
      case 'POSTED_SOLUTION': return <MessageSquare className="h-5 w-5 text-green-500" />;
      case 'EARNED_ACHIEVEMENT': return <Trophy className="h-5 w-5 text-amber-500" />;
      case 'CREATED_LISTING': return <ShoppingBag className="h-5 w-5 text-purple-500" />;
      case 'LEFT_REVIEW': return <Star className="h-5 w-5 text-yellow-500" />;
      default: return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getTitle = (log: ActivityLog) => {
    switch (log.type) {
      case 'POSTED_PROBLEM': return 'Asked a new problem';
      case 'POSTED_SOLUTION': return 'Posted a solution';
      case 'EARNED_ACHIEVEMENT': return 'Earned an achievement';
      case 'CREATED_LISTING': return 'Listed a new item';
      case 'LEFT_REVIEW': return 'Left a review';
      default: return 'Performed an action';
    }
  };

  return (
    <div className="space-y-4">
      {logs.map((log) => (
        <Card key={log.id} className="overflow-hidden">
          <CardContent className="p-4 sm:p-5 flex items-start gap-4">
            <div className="mt-0.5 bg-gray-50 dark:bg-zinc-900 p-2 rounded-full ring-1 ring-gray-100 dark:ring-white/5">
              {getIcon(log.type)}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium text-sm sm:text-base">{getTitle(log)}</p>
                <span className="text-xs text-gray-400 whitespace-nowrap">
                  {formatDistanceToNow(new Date(log.createdAt), { addSuffix: true })}
                </span>
              </div>
              
              {/* Context-specific metadata rendering */}
              {log.metadata?.title && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  "{log.metadata.title}"
                </p>
              )}
              {log.metadata?.problemTitle && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  on "{log.metadata.problemTitle}"
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
