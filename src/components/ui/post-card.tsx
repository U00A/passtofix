"use client";

import {
  Send,
  Heart,
  Bookmark,
  MoreHorizontal,
  MessageCircle
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PostCardProps {
  author?: {
    name: string;
    handle: string;
    avatar: string;
  };
  content?: string;
  image?: string;
  timestamp?: string;
  likes?: number;
  comments?: number;
}

export function PostCard({
  author = {
    name: "PassToFix Pro",
    handle: "@ptf_official",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
  },
  content = "Just finished a complex MacBook logic board repair! 🛠️ High-end electronics demand precision and the right tools. Check out this clean micro-soldering job. #RepairRevolution #MicroSoldering",
  image = "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80",
  timestamp = "2h",
  likes = 128,
  comments = 24
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[35rem] rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl overflow-hidden mb-8 group transition-all duration-300 hover:border-violet-500/30">
      {/* Header */}
      <div className="flex items-center justify-between p-5 pb-2">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-violet-500/20">
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="flex flex-col text-sm font-bold text-white">
              <span className="flex items-center gap-1">
                {author.name}
                <span className="w-1 h-1 rounded-full bg-violet-500" />
              </span>
              <span className="flex items-center gap-1.5 opacity-50 text-xs font-medium">
                {author.handle}
                <span className="w-1 h-1 rounded-full bg-white/20" />
                {timestamp}
              </span>
            </h3>
          </div>
        </div>
        <button className="p-2 text-white/40 hover:text-white transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="px-5 py-3">
        <p className="text-sm md:text-base text-white/80 leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
      </div>

      {/* Media */}
      <div className="px-5">
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/5 bg-zinc-900 group-hover:border-white/10 transition-all duration-500">
          <Image
            src={image}
            alt="Post content"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 600px"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 px-6 flex items-center justify-between gap-2 border-t border-white/5 mt-4">
        <div className="flex items-center gap-4 grow">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-2 transition-all duration-300",
              isLiked ? "bg-red-500/10 text-red-500" : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
            <span className="text-xs font-bold sm:inline hidden">
              {isLiked ? likes + 1 : likes}
            </span>
          </button>

          <button
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-2 transition-all duration-300",
              isBookmarked ? "bg-violet-500/10 text-violet-500" : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
            <span className="text-xs font-bold sm:inline hidden">
                {isBookmarked ? "Saved" : "Save"}
            </span>
          </button>
          
          <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-white/60 hover:bg-white/5 hover:text-white transition-all duration-300">
             <MessageCircle className="w-5 h-5" />
             <span className="text-xs font-bold sm:inline hidden">{comments}</span>
          </button>
        </div>

        <button className="flex items-center justify-center p-2.5 rounded-xl text-white/60 hover:bg-white/5 hover:text-white transition-all duration-300 group/send">
          <Send className="w-5 h-5 transition-transform group-hover/send:-translate-y-1 group-hover/send:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
