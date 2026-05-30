import { getSystemSettings } from "@/lib/actions/admin";
import SystemSettingsForm from "@/components/admin/SystemSettingsForm";
import MaintenanceModeToggle from "@/components/admin/MaintenanceModeToggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminSettingsPage() {
  const settings = await getSystemSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-muted-foreground">
          Configure global platform parameters and maintenance mode.
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Core Configuration</CardTitle>
            <CardDescription>
              Adjust platform behavior and financial parameters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SystemSettingsForm settings={settings} />
          </CardContent>
        </Card>

        <Card className="border-red-100 dark:border-red-900 bg-red-50/10 dark:bg-red-950/20">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>
              Actions here can disrupt platform availability.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Use maintenance mode to block user access during updates.
            </p>
            <MaintenanceModeToggle initialState={settings.maintenanceMode} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
