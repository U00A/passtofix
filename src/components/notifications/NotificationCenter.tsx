"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import NotificationItem from "./NotificationItem";
import { Button } from "@/components/ui/button";
import { CheckCheck, BellOff } from "lucide-react";
import { markAllAsRead } from "@/lib/actions/notifications";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
  id: string;
  type: string;
  title: string;
  content: string | null;
  link: string | null;
  read: boolean;
  createdAt: Date;
}


import { isToday, isYesterday } from "date-fns";

export default function NotificationCenter({ 
  initialNotifications, 
  totalUnread 
}: { 
  initialNotifications: Notification[], 
  totalUnread: number 
}) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [activeTab, setActiveTab] = useState("all");
  
  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, read: true }) as Notification));
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Failed to mark all as read");
    }
  };

  const filteredNotifications = activeTab === "unread" 
    ? notifications.filter(n => !n.read)
    : notifications;

  const hasUnread = notifications.some(n => !n.read);

  // Group notifications
  const groups = {
    today: filteredNotifications.filter(n => isToday(new Date(n.createdAt))),
    yesterday: filteredNotifications.filter(n => isYesterday(new Date(n.createdAt))),
    earlier: filteredNotifications.filter(n => !isToday(new Date(n.createdAt)) && !isYesterday(new Date(n.createdAt))),
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Notification Header Card */}
      <div className="bg-white/40 dark:bg-zinc-900/40 backdrop-blur-3xl border border-white/20 dark:border-white/5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-3xl p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                 Notifications
               </h1>
               {hasUnread && (
                 <span className="flex h-3 w-3 relative">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                 </span>
               )}
            </div>
            <p className="text-muted-foreground text-sm font-medium">
               You have <span className="text-primary font-bold">{totalUnread}</span> unread alerts
            </p>
          </div>
          
          {hasUnread && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleMarkAllRead}
              className="rounded-full border-primary/20 hover:bg-primary/5 hover:text-primary transition-all text-xs"
            >
              <CheckCheck className="mr-2 h-3.5 w-3.5" />
              Mark all read
            </Button>
          )}
        </div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full justify-start bg-transparent p-0 border-b border-white/10 h-auto rounded-none gap-6 mb-6">
            <TabsTrigger 
              value="all" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground bg-transparent px-2 py-3 font-semibold text-muted-foreground transition-all hover:text-foreground/80"
            >
              All Activity
            </TabsTrigger>
            <TabsTrigger 
              value="unread" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground bg-transparent px-2 py-3 font-semibold text-muted-foreground transition-all hover:text-foreground/80 group"
            >
               Unread
               {totalUnread > 0 && (
                 <span className="ml-2 bg-primary/10 text-primary group-data-[state=active]:bg-primary group-data-[state=active]:text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full transition-colors">
                   {totalUnread}
                 </span>
               )}
            </TabsTrigger>
          </TabsList>

          <div className="space-y-8 min-h-[400px]">
             <AnimatePresence mode="popLayout">
               {filteredNotifications.length > 0 ? (
                 <>
                   {groups.today.length > 0 && (
                     <div className="space-y-4">
                       <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Today</h3>
                       {groups.today.map((notification) => (
                         <NotificationItem key={notification.id} notification={notification} />
                       ))}
                     </div>
                   )}

                   {groups.yesterday.length > 0 && (
                     <div className="space-y-4">
                       <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Yesterday</h3>
                       {groups.yesterday.map((notification) => (
                         <NotificationItem key={notification.id} notification={notification} />
                       ))}
                     </div>
                   )}

                   {groups.earlier.length > 0 && (
                     <div className="space-y-4">
                       <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Earlier</h3>
                       {groups.earlier.map((notification) => (
                         <NotificationItem key={notification.id} notification={notification} />
                       ))}
                     </div>
                   )}
                 </>
               ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                      <div className="relative w-24 h-24 mb-6">
                         <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-violet-500/20 rounded-full blur-xl animate-pulse"></div>
                         <div className="relative w-full h-full bg-card rounded-full flex items-center justify-center border border-white/10 shadow-xl">
                             <BellOff className="w-10 h-10 text-muted-foreground/50" />
                         </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">All caught up!</h3>
                      <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                         {activeTab === 'unread' ? "You have no unread notifications." : "You're up to date with all activity."}
                      </p>
                  </motion.div>
               )}
             </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
