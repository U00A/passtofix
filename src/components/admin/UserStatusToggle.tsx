'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toggleUserStatus } from '@/lib/actions/admin';
import { toast } from 'sonner';
import { Ban, CheckCircle } from 'lucide-react';

interface UserStatusToggleProps {
  userId: string;
  initiallyActive: boolean;
}

export default function UserStatusToggle({ userId, initiallyActive }: UserStatusToggleProps) {
  const [isActive, setIsActive] = useState(initiallyActive);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    try {
      const result = await toggleUserStatus(userId, !isActive);
      if (result.success) {
        setIsActive(!isActive);
        toast.success(`User ${!isActive ? 'activated' : 'suspended'} successfully`);
      }
    } catch (error) {
      toast.error('Failed to update user status');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={isActive ? "outline" : "default"}
      size="sm"
      onClick={handleToggle}
      disabled={loading}
      className="gap-2"
    >
      {isActive ? (
        <>
          <Ban className="h-4 w-4 text-red-500" />
          Suspend
        </>
      ) : (
        <>
          <CheckCircle className="h-4 w-4 text-emerald-500" />
          Activate
        </>
      )}
    </Button>
  );
}
