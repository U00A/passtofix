import { 
  Users, 
  Store, 
  AlertTriangle, 
  TrendingUp, 
  Activity,
  ArrowDownRight,
  ShoppingBag,
  ListTodo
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
    },
    {
      title: "Marketplace Items",
      value: adminStats.itemCount?.toLocaleString() || "0",
      icon: ShoppingBag,
      color: "text-emerald-600"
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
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

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {!adminStats.activityLogs || adminStats.activityLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No recent activity found.</p>
              ) : (
                adminStats.activityLogs.map((activity: any) => (
                  <div key={activity.id} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {activity.user?.name || 'Unknown User'} performed {activity.type}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListTodo className="h-5 w-5" /> Pending Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {!adminStats.pendingActions || adminStats.pendingActions.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No pending actions.</p>
              ) : (
                adminStats.pendingActions.map((action: any, i: number) => (
                  <div key={i} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{action.title}</p>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                    <div className="text-sm font-medium bg-muted px-2 py-1 rounded-full">{action.count}</div>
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
