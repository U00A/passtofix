import { getDetailedStats } from "@/lib/actions/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  ShoppingBag, 
  AlertCircle, 
  CheckCircle2, 
  TrendingUp, 
  DollarSign,
  Activity
} from "lucide-react";

export default async function PlatformStatsPage() {
  const stats = await getDetailedStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Analytics</h1>
        <p className="text-muted-foreground">
          Real-time monitoring and historical growth data.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeUsers} active accounts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(stats.revenue.monthly / 100).toLocaleString()} DA</div>
            <p className="text-xs text-muted-foreground">
              {(stats.revenue.total / 100).toLocaleString()} total life-time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solved Problems</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.content.solved}</div>
            <p className="text-xs text-muted-foreground">
              Out of {stats.content.problems} total posts
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.content.items}</div>
            <p className="text-xs text-muted-foreground">
              {stats.content.completedDeals} deals completed
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>User Growth (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[200px] flex items-center justify-center border-2 border-dashed rounded-lg bg-muted/50">
              <div className="text-center">
                <TrendingUp className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <span className="text-2xl font-bold">{stats.engagement.growth}</span>
                <p className="text-sm text-muted-foreground">New signups this month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Platform Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <Activity className="h-4 w-4 text-emerald-500 mr-2" />
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">Monthly Active Users</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.engagement.monthlyActive} users logged in recently
                  </p>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="text-sm font-semibold mb-3">Recent Problem Posts</h4>
                <div className="space-y-3">
                  {stats.recents.problems.map((p: any) => (
                    <div key={p.id} className="text-xs">
                      <p className="font-medium truncate">{p.title}</p>
                      <p className="text-muted-foreground">by {p.author.name || p.author.username}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="text-sm font-semibold mb-3">New Marketplace Items</h4>
                <div className="space-y-3">
                  {stats.recents.items.map((i: any) => (
                    <div key={i.id} className="text-xs">
                      <p className="font-medium truncate">{i.title}</p>
                      <p className="text-muted-foreground">{i.price.toLocaleString()} DA</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
