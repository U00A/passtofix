"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { Edit2, Trash2, FileText, ShoppingBag, Loader2 } from "lucide-react";
import Link from "next/link";
// import { useRouter } from "next/navigation";

interface DraftContent {
  title?: string;
  description?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any; 
}

interface Draft {
  id: string;
  type: "PROBLEM" | "MARKETPLACE";
  content: DraftContent;
  updatedAt: string;
}

export default function DraftsDashboard() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  // const router = useRouter(); // Removing unused router

  useEffect(() => {
    fetchDrafts();
  }, []);

  const fetchDrafts = async () => {
    try {
      const res = await fetch("/api/drafts");
      if (res.ok) {
        const data = await res.json();
        setDrafts(data);
      }
    } catch (error) {
      console.error("Failed to fetch drafts", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => { // keeping id for future use
      console.log("deleting", id);
      alert("Delete functionality coming in next iteration");
  };

  if (loading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (drafts.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
        <div className="mx-auto h-12 w-12 text-gray-400 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
            <FileText className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">No drafts found</h3>
        <p className="mt-1 text-sm text-gray-500">You haven&apos;t saved any unfinished work yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {drafts.map((draft) => {
        const isProblem = draft.type === "PROBLEM";
        const title = isProblem 
            ? (draft.content.title || "Untitled Problem")
            : (draft.content.title || "Untitled Listing");
            
        const editLink = isProblem ? "/problems/new" : "/marketplace/new"; // In real app, might pass query param ?draftId=...

        return (
          <div key={draft.id} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    isProblem ? "bg-blue-100 text-blue-800" : "bg-orange-100 text-orange-800"
                }`}>
                    {isProblem ? <FileText className="w-3 h-3 mr-1" /> : <ShoppingBag className="w-3 h-3 mr-1" />}
                    {isProblem ? "Problem" : "Listing"}
                </span>
                <span className="text-xs text-gray-400">
                    {formatDistanceToNow(new Date(draft.updatedAt), { addSuffix: true })}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {title}
              </h3>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3">
                 {isProblem ? draft.content.description : draft.content.description || "No description"}
              </p>
            </div>

            <div className="px-5 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <button 
                    onClick={() => handleDelete(draft.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20"
                    title="Delete Draft"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
                
                <Link 
                    href={editLink}
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors shadow-sm"
                >
                    <Edit2 className="w-4 h-4 mr-1.5" />
                    Resume
                </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
