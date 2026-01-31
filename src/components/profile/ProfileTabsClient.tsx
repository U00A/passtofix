"use client";

import { useState } from "react";
import MyConsultationsTab from "./MyConsultationsTab";
import { FileText, ShoppingBag, PenTool, Activity, MessageSquare } from "lucide-react";
import DraftsList from "./DraftsList";
import MyProblemsTab from "./MyProblemsTab";
import MyListingsTab from "./MyListingsTab";

type Tab = "activity" | "posts" | "marketplace" | "drafts" | "consultations";

export default function ProfileTabsClient() {
  const [activeTab, setActiveTab] = useState<Tab>("drafts"); // Or default to consultations if coming from payment?

  return (
    <div>
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-8 overflow-x-auto scroller-hide" aria-label="Profile Sections">
           <button
            onClick={() => setActiveTab("consultations")}
             className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
              ${activeTab === "consultations"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"}
            `}
          >
            <MessageSquare className="w-4 h-4" />
            Consultations
          </button>

          <button
            onClick={() => setActiveTab("activity")}
            className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
              ${activeTab === "activity"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"}
            `}
          >
            <Activity className="w-4 h-4" />
            Activity
          </button>

          <button
            onClick={() => setActiveTab("posts")}
             className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
              ${activeTab === "posts"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"}
            `}
          >
           <FileText className="w-4 h-4" />
            My Problems
          </button>

          <button
            onClick={() => setActiveTab("marketplace")}
             className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
              ${activeTab === "marketplace"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"}
            `}
          >
            <ShoppingBag className="w-4 h-4" />
            My Listings
          </button>

           <button
            onClick={() => setActiveTab("drafts")}
             className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2
              ${activeTab === "drafts"
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"}
            `}
          >
            <PenTool className="w-4 h-4" />
            Drafts
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === "consultations" && <MyConsultationsTab />}
        {activeTab === "drafts" && <DraftsList />}
        
        {activeTab === "activity" && (
            <div className="text-center py-12 text-gray-500">
                <p>Recent activity feed coming soon.</p>
            </div>
        )}

        {activeTab === "posts" && <MyProblemsTab />}

        {activeTab === "marketplace" && <MyListingsTab />}
      </div>
    </div>
  );
}
