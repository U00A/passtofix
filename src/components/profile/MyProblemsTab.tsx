"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { formatDistanceToNow } from "date-fns";
import { Loader2, MessageSquare, AlertCircle, CheckCircle, Lock, HelpCircle } from "lucide-react";
import Link from "next/link";
import CategoryBadge from "@/components/ui/CategoryBadge";

interface Problem {
  id: string;
  title: string;
  slug: string;
  status: "OPEN" | "SOLVED" | "CLOSED";
  category: {
    id: string;
    name: string;
    icon: string;
  };
  createdAt: string;
  _count: {
    comments: number;
    votes: number;
  }
}

export default function MyProblemsTab() {
  const { data: session } = useSession();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProblems = useCallback(async () => {
    if (!session?.user?.id) return;
    try {
      const res = await fetch(`/api/problems?authorId=${session.user.id}`);
      if (!res.ok) throw new Error("Failed to fetch problems");
      const data = await res.json();
      setProblems(data.problems);
    } catch (err) {
      setError("Unable to load your problems.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  const statusConfig = {
    OPEN: { color: "text-blue-600 bg-blue-50 border-blue-100", icon: HelpCircle, label: "Open" },
    SOLVED: { color: "text-green-600 bg-green-50 border-green-100", icon: CheckCircle, label: "Solved" },
    CLOSED: { color: "text-gray-600 bg-gray-50 border-gray-100", icon: Lock, label: "Closed" },
  };

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
        <AlertCircle className="w-5 h-5" />
        {error}
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
        <div className="mx-auto h-12 w-12 text-gray-400 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
            <MessageSquare className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">No questions asked</h3>
        <p className="mt-1 text-sm text-gray-500 mb-4">You haven&apos;t posted any problems yet.</p>
        <Link 
            href="/problems/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
            Ask a Question
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white">My Questions</h2>
        <Link 
            href="/problems/new"
            className="text-sm text-primary hover:underline font-medium"
        >
            + Ask Question
        </Link>
      </div>

      <div className="space-y-4">
        {problems.map((problem) => {
           const StatusIcon = statusConfig[problem.status].icon;
           
           return (
            <div key={problem.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 hover:border-primary/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-2">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${statusConfig[problem.status].color}`}>
                           <StatusIcon className="w-3 h-3 mr-1" />
                           {statusConfig[problem.status].label}
                        </span>
                        <span className="text-xs text-gray-400">• {formatDistanceToNow(new Date(problem.createdAt), { addSuffix: true })}</span>
                   </div>
                   
                   <Link href={`/problems/${problem.id}`} className="block group">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                            {problem.title}
                        </h3>
                    </Link>

                    <div className="mt-2 flex items-center gap-4">
                        <CategoryBadge name={problem.category.name} icon={problem.category.icon} size="sm" />
                    </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-500 border-t sm:border-t-0 sm:border-l border-gray-100 dark:border-gray-700 pt-4 sm:pt-0 sm:pl-6 shrink-0">
                    <div className="text-center">
                        <span className="block text-lg font-bold text-gray-900 dark:text-white">{problem._count.votes}</span>
                        <span className="text-xs">Votes</span>
                    </div>
                    <div className="text-center">
                        <span className={`block text-lg font-bold ${problem.status === 'SOLVED' ? 'text-green-600' : 'text-gray-700 dark:text-white'}`}>
                            {problem._count.comments}
                        </span>
                        <span className="text-xs">Answers</span>
                    </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
