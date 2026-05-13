"use client";

import { useState } from "react";
import { UserRole } from "@prisma/client";
import { updateUserRole } from "@/lib/actions/admin";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface UserRoleSelectProps {
  userId: string;
  currentRole: UserRole;
}

export default function UserRoleSelect({ userId, currentRole }: UserRoleSelectProps) {
  const [loading, setLoading] = useState(false);

  const handleRoleChange = async (newRole: string) => {
    setLoading(true);
    try {
      await updateUserRole(userId, newRole as UserRole);
      toast.success(`Role updated to ${newRole}`);
    } catch (error) {
      toast.error("Failed to update role");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Select
      disabled={loading}
      defaultValue={currentRole}
      onValueChange={handleRoleChange}
    >
      <SelectTrigger className="w-[130px] ml-auto">
        <SelectValue placeholder="Select role" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={UserRole.USER}>User</SelectItem>
        <SelectItem value={UserRole.PRO}>Pro</SelectItem>
        <SelectItem value={UserRole.BUSINESS}>Business</SelectItem>
        <SelectItem value={UserRole.MODERATOR}>Moderator</SelectItem>
        <SelectItem value={UserRole.ADMIN}>Admin</SelectItem>
      </SelectContent>
    </Select>
  );
}
