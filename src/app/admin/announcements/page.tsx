import { getAnnouncements } from "@/lib/actions/admin";
import AnnouncementManager from "./AnnouncementManager";

export default async function AdminAnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Announcements</h1>
        <p className="text-muted-foreground">
          Create and manage announcements that appear to all users on the platform.
        </p>
      </div>

      <AnnouncementManager initialAnnouncements={announcements} />
    </div>
  );
}
