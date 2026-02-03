import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getNotifications } from "@/lib/actions/notifications";
import NotificationCenter from "@/components/notifications/NotificationCenter";
import MobilePageHeader from "@/components/layout/MobilePageHeader";

export const metadata = {
  title: 'Notifications | SGMHA',
  description: 'Manage your notifications and alerts.',
};

export default async function NotificationsPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  // Fetch initial notifications (server-side)
  const { notifications, unreadCount } = await getNotifications();

  return (
    <>
      <MobilePageHeader title="Notifications" />
      <div className="container mx-auto px-4 py-8 min-h-screen bg-background text-foreground">
        <NotificationCenter 
          initialNotifications={notifications} 
          totalUnread={unreadCount} 
        />
      </div>
    </>
  );
}
