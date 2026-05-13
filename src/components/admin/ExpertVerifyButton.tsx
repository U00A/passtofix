"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { verifyExpert } from "@/lib/actions/admin";
import { toast } from "sonner";
import { Check, X } from "lucide-react";

interface ExpertVerifyButtonProps {
  userId: string;
}

export default function ExpertVerifyButton({ userId }: ExpertVerifyButtonProps) {
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleVerify(verified: boolean) {
    try {
      setIsUpdating(true);
      await verifyExpert(userId, verified);
      if (verified) {
        toast.success("Expert verified successfully");
      } else {
        toast.info("Application rejected");
      }
    } catch (error) {
      toast.error("Failed to update verification status");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        variant="outline"
        className="h-8 text-xs border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800"
        onClick={() => handleVerify(true)}
        disabled={isUpdating}
      >
        <Check className="h-3 w-3 mr-1" />
        Approve
      </Button>
      <Button
        size="sm"
        variant="outline"
        className="h-8 text-xs border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
        onClick={() => handleVerify(false)}
        disabled={isUpdating}
      >
        <X className="h-3 w-3 mr-1" />
        Reject
      </Button>
    </div>
  );
}
