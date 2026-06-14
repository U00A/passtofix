"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { InstallmentCalculator } from './InstallmentCalculator';
import { CreditCard } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface InstallmentRequestDialogProps {
  itemId: string;
  price: number;
  sellerId: string; // To check if user is seller
  currentUserId?: string;
  disabled?: boolean;
  buttonClassName?: string;
}

export default function InstallmentRequestDialog({ 
  itemId, 
  price, 
  sellerId, 
  currentUserId,
  disabled,
  buttonClassName
}: InstallmentRequestDialogProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen && !currentUserId) {
        toast.error("Please login to request installments");
        router.push('/login');
        return;
    }
    setOpen(newOpen);
  };

  if (currentUserId === sellerId) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className={buttonClassName || "w-full gap-2 border-primary/20 hover:bg-primary/5"} 
          disabled={disabled}
        >
          <CreditCard className="h-4 w-4 mr-2" />
          Request Payment Plan
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md bg-background border border-border shadow-2xl rounded-xl">
        <DialogHeader>
          <DialogTitle>Request Payment Plan</DialogTitle>
          <DialogDescription>
            Propose a payment schedule to the seller.
          </DialogDescription>
        </DialogHeader>
        
        <InstallmentCalculator 
            itemId={itemId}
            price={price}
            variant="minimal"
            onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
