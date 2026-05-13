"use client";

import { useState } from "react";
import { verifyShop } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { CheckCircle2, XCircle } from "lucide-react";

interface ShopVerificationToggleProps {
  shopId: string;
  initiallyVerified: boolean;
}

export default function ShopVerificationToggle({ shopId, initiallyVerified }: ShopVerificationToggleProps) {
  const [verified, setVerified] = useState(initiallyVerified);
  const [loading, setLoading] = useState(false);

  const toggleVerification = async () => {
    setLoading(true);
    const newState = !verified;
    try {
      await verifyShop(shopId, newState);
      setVerified(newState);
      toast.success(newState ? "Shop verified successfully" : "Shop unverified");
    } catch (error) {
      toast.error("Failed to update verification status");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      size="sm"
      variant={verified ? "outline" : "default"}
      onClick={toggleVerification}
      disabled={loading}
      className="gap-2"
    >
      {verified ? (
        <>
          <XCircle className="h-4 w-4 text-destructive" />
          Unverify
        </>
      ) : (
        <>
          <CheckCircle2 className="h-4 w-4" />
          Verify Shop
        </>
      )}
    </Button>
  );
}
