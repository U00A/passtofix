"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { 
  MessageCircle, CornerDownRight, ThumbsUp, UserPlus, 
  Mail, DollarSign, Calendar, Star, Bell, Trophy, ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { markAsRead } from "@/lib/actions/notifications";

interface NotificationItemProps {
  notification: {
    id: string;
    type: string;
    title: string;
    content: string | null;
    link: string | null;
    read: boolean;
    createdAt: Date;
  };
}

export default function NotificationItem({ notification }: NotificationItemProps) {
  const [isRead, setIsRead] = useState(notification.read);

  const handleRead = async () => {
    if (!isRead) {
      setIsRead(true);
      await markAsRead(notification.id);
    }
  };

  const getIconStyles = (type: string) => {
    switch (type) {
      case 'COMMENT': return { icon: <MessageCircle className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-blue-500 to-indigo-600" };
      case 'REPLY': return { icon: <CornerDownRight className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-indigo-500 to-purple-600" };
      case 'SOLUTION': return { icon: <ShieldCheck className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-emerald-500 to-green-600" };
      case 'UPVOTE': return { icon: <ThumbsUp className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-orange-400 to-red-500" };
      case 'FOLLOW': return { icon: <UserPlus className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-violet-500 to-fuchsia-600" };
      case 'MESSAGE': return { icon: <Mail className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-pink-500 to-rose-600" };
      case 'TRANSACTION': return { icon: <DollarSign className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-emerald-400 to-teal-600" };
      case 'BOOKING': return { icon: <Calendar className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-cyan-500 to-blue-600" };
      case 'REVIEW': return { icon: <Star className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-yellow-400 to-amber-600" };
      case 'ACHIEVEMENT': return { icon: <Trophy className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-amber-300 to-yellow-500 shadow-amber-500/20" };
      default: return { icon: <Bell className="w-5 h-5 text-white" />, bg: "bg-gradient-to-br from-zinc-500 to-zinc-700" };
    }
  };

  const { icon, bg } = getIconStyles(notification.type);

  const Content = (
    <div 
      className={cn(
        "group relative flex gap-4 p-4 rounded-2xl transition-all duration-300 border overflow-hidden backdrop-blur-sm",
        isRead 
          ? "bg-white/50 dark:bg-zinc-900/40 border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 hover:bg-white/80 dark:hover:bg-zinc-800/60" 
          : "bg-gradient-to-r from-primary/5 via-background to-background border-primary/20 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)] hover:shadow-md hover:border-primary/30"
      )}
      onClick={handleRead}
    >
      {/* Unread Indicator Glow */}
      {!isRead && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/60" />
      )}

      <div className={cn(
        "shrink-0 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-300",
        bg
      )}>
        {icon}
      </div>
      
      <div className="flex-1 space-y-1 py-0.5">
        <div className="flex justify-between items-start gap-2">
           <h4 className={cn("text-sm font-semibold leading-none", !isRead ? "text-foreground" : "text-muted-foreground group-hover:text-foreground transition-colors")}>
             {notification.title}
           </h4>
           <span className="text-[10px] uppercase tracking-wider font-medium text-muted-foreground whitespace-nowrap bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
             {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
           </span>
        </div>
        
        {notification.content && (
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
            {notification.content}
          </p>
        )}
      </div>

      {!isRead && (
          <div className="self-center">
             <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_var(--primary)] animate-pulse" />
          </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className="mb-3"
    >
      {notification.link ? (
        <Link href={notification.link} className="block">
          {Content}
        </Link>
      ) : (
        Content
      )}
    </motion.div>
  );
}
