"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateReportStatus } from "@/lib/actions/admin";
import { toast } from "sonner";
import { ReportStatus } from "@prisma/client";

interface ReportStatusSelectProps {
  reportId: string;
  currentStatus: ReportStatus;
}

export default function ReportStatusSelect({ reportId, currentStatus }: ReportStatusSelectProps) {
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleStatusChange(value: string) {
    try {
      setIsUpdating(true);
      await updateReportStatus(reportId, value as ReportStatus);
      toast.success("Report status updated successfully");
    } catch {
      toast.error("Failed to update report status");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <Select
      defaultValue={currentStatus}
      onValueChange={handleStatusChange}
      disabled={isUpdating}
    >
      <SelectTrigger className="w-[140px] h-8 text-xs">
        <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="PENDING">Pending</SelectItem>
        <SelectItem value="REVIEWING">Reviewing</SelectItem>
        <SelectItem value="RESOLVED">Resolved</SelectItem>
        <SelectItem value="DISMISSED">Dismissed</SelectItem>
      </SelectContent>
    </Select>
  );
}
