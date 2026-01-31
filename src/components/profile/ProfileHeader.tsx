"use client";

import Image from "next/image";
import { User } from "next-auth";
import { format } from "date-fns";
import { MapPin, Calendar, Star, ShieldCheck, Mail } from "lucide-react";

interface ProfileHeaderProps {
  user: User & {
    createdAt?: Date; // Extended user type might have createdAt
  };
  stats?: {
    reputation: number;
    posts: number;
    solutions: number;
  };
  isOwnProfile?: boolean;
}

export default function ProfileHeader({ user, stats, isOwnProfile }: ProfileHeaderProps) {
  // Default stats if not provided
  const reputation = stats?.reputation || 0;
  
  return (
    <div className="relative">
      {/* Cover Photo - Parallax effect could be added here */}
      <div className="h-48 md:h-64 w-full bg-gradient-to-r from-primary to-primary/80 overflow-hidden relative">
        <div className="absolute inset-0 bg-black/10" />
        {/* Abstract pattern or actual cover image would go here */}
        <div className="absolute bottom-4 right-4 text-white text-xs md:text-sm bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
         TechFix Member
        </div>
      </div>

      {/* Main Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="relative -mt-16 sm:-mt-20 mb-6 flex flex-col sm:flex-row items-center sm:items-end sm:space-x-5">
          
          {/* Avatar */}
          <div className="relative">
            <div className="h-32 w-32 sm:h-40 sm:w-40 rounded-full border-4 border-white dark:border-gray-900 overflow-hidden bg-white shadow-lg">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Profile"}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-primary text-white text-4xl font-bold">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </div>
              )}
            </div>
            {/* Online Status Indicator */}
            <div className="absolute bottom-2 right-2 h-5 w-5 bg-green-500 border-4 border-white dark:border-gray-900 rounded-full" title="Online" />
          </div>

          {/* Text Info */}
          <div className="mt-4 sm:mt-0 text-center sm:text-left flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                 <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center sm:justify-start gap-2">
                  {user.name}
                  <ShieldCheck className="h-5 w-5 text-blue-500" aria-label="Verified User" />
                </h1>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">@{user.email?.split("@")[0] || "username"}</p>
              </div>
              
              {/* Action Buttons (Desktop) */}
               {isOwnProfile && (
                <div className="mt-4 sm:mt-0 hidden sm:flex space-x-3">
                   <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
                    Edit Profile
                  </button>
                </div>
              )}
            </div>

            {/* Meta Details */}
             <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>Algiers, Algeria</span>
              </div>
               <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Joined {format(new Date(), "MMMM yyyy")}</span>
              </div>
               <div className="flex items-center gap-1">
                 <Mail className="h-4 w-4" />
                 <span>{user.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
             <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Reputation</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{reputation}</p>
             </div>
             <div className="h-8 w-8 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
               <Star className="h-5 w-5 fill-current" />
             </div>
           </div>
           
           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
             <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Posts</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats?.posts || 0}</p>
             </div>
             <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                 {/* FileText icon replacement or similar */}
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
             </div>
           </div>

           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
             <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Solutions</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{stats?.solutions || 0}</p>
             </div>
             <div className="h-8 w-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
               <ShieldCheck className="h-5 w-5" />
             </div>
           </div>

           {/* Drafts/Private count could go here */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
             <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Level</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">Expert</p>
             </div>
              <div className="h-8 w-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                {/* Sparkles icon */}
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
             </div>
           </div>

        </div>
      </div>
    </div>
  );
}
