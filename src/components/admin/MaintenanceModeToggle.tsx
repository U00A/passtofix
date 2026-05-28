"use client";

import { useState } from "react";
import { updateSystemSettings } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { AlertTriangle, Loader2 } from "lucide-react";

interface MaintenanceModeToggleProps {
  initialState: boolean;
}

export default function MaintenanceModeToggle({ initialState }: MaintenanceModeToggleProps) {
  const [isMaintenance, setIsMaintenance] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const toggleMaintenance = async () => {
    setLoading(true);
    try {
      const newState = !isMaintenance;
      await updateSystemSettings({ maintenanceMode: newState });
      setIsMaintenance(newState);
      if (newState) {
        toast.warning("Platform is now in Maintenance Mode");
      } else {
        toast.success("Maintenance Mode disabled");
      }
    } catch (error) {
      toast.error("Failed to toggle maintenance mode");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      variant={isMaintenance ? "default" : "destructive"} 
      onClick={toggleMaintenance}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <AlertTriangle className="mr-2 h-4 w-4" />
      )}
      {isMaintenance ? "Disable Maintenance Mode" : "Enable Maintenance Mode"}
    </Button>
  );
}
