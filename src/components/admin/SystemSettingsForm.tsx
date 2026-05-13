"use client";

import { useState } from "react";
import { updateSystemSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";

interface SystemSettingsFormProps {
  settings: any;
}

export default function SystemSettingsForm({ settings }: SystemSettingsFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    maintenanceMode: settings.maintenanceMode,
    registrationOpen: settings.registrationOpen,
    platformFeePercent: settings.platformFeePercent,
    supportEmail: settings.supportEmail,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateSystemSettings(formData);
      toast.success("Settings updated successfully");
    } catch (error) {
      toast.error("Failed to update settings");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="supportEmail">Support Email</Label>
          <Input 
            id="supportEmail"
            type="email"
            value={formData.supportEmail}
            onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
            placeholder="support@sgmha.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="platformFee">Platform Fee (%)</Label>
          <Input 
            id="platformFee"
            type="number"
            value={formData.platformFeePercent}
            onChange={(e) => setFormData({ ...formData, platformFeePercent: parseFloat(e.target.value) })}
            placeholder="10"
            min="0"
            max="100"
            step="0.1"
          />
        </div>
      </div>

      <div className="flex flex-col space-y-4 pt-4 border-t">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Registration Open</Label>
            <p className="text-xs text-muted-foreground">Allow new users to sign up.</p>
          </div>
          <Switch 
            checked={formData.registrationOpen}
            onCheckedChange={(checked) => setFormData({ ...formData, registrationOpen: checked })}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label className="text-red-600">Maintenance Mode</Label>
            <p className="text-xs text-muted-foreground">Put the platform in read-only mode.</p>
          </div>
          <Switch 
            checked={formData.maintenanceMode}
            onCheckedChange={(checked) => setFormData({ ...formData, maintenanceMode: checked })}
          />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button type="submit" disabled={loading}>
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Save Settings
        </Button>
      </div>
    </form>
  );
}
