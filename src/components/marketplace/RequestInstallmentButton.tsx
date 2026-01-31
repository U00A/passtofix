"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { InstallmentCalculator } from './InstallmentCalculator';
import { CreditCard, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface RequestInstallmentButtonProps {
  itemId: string;
  price: number;
  disabled?: boolean;
}

export default function RequestInstallmentButton({
  itemId,
  price,
  disabled
}: RequestInstallmentButtonProps) {
  const [open, setOpen] = useState(false);
  const [selectedMonths, setSelectedMonths] = useState<3 | 6 | 12>(3);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRequest = async () => {
    setLoading(true);
    
    try {
      const response = await fetch(`/api/marketplace/${itemId}/request-installment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ months: selectedMonths })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to request installment plan');
      }

      toast.success('Request Sent!', {
        description: 'The seller will review your installment request.',
      });

      setOpen(false);
      router.push('/dashboard/installments');

    } catch (error: any) {
      toast.error('Error', {
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full"
          disabled={disabled}
        >
          <CreditCard className="mr-2 h-4 w-4" />
          Pay in Installments
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Request Installment Plan</DialogTitle>
          <DialogDescription>
            Choose your preferred payment plan. The seller will review and approve your request.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <InstallmentCalculator
            itemId={itemId}
            price={price}
            variant="minimal"
            onSuccess={() => {
              setOpen(false);
              router.push('/dashboard/installments');
            }}
          />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleRequest}
            disabled={loading}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Send Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
