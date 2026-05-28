import { 
  Users, 
  Store, 
  AlertTriangle, 
  TrendingUp, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { getAdminStats } from "@/lib/actions/admin";

export default async function AdminDashboardPage() {
  const adminStats = await getAdminStats();

  const stats = [
    {
      title: "Total Users",
      value: adminStats.userCount.toLocaleString(),
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Active Shops",
      value: adminStats.shopCount.toLocaleString(),
      icon: Store,
      color: "text-purple-600"
    },
    {
      title: "Active Problems",
      value: adminStats.problemCount.toLocaleString(),
      icon: AlertTriangle,
      color: "text-amber-600"
    },
    {
      title: "Pending Reports",
      value: adminStats.reportCount.toLocaleString(),
      icon: Activity,
      color: "text-rose-600"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
        <p className="text-muted-foreground">
          Welcome back, Admin. Here&apos;s what&apos;s happening on the platform today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {adminStats.recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No recent activity found.</p>
              ) : (
                adminStats.recentActivity.map((activity: any) => (
                  <div key={activity.id} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.time).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
