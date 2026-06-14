'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Calculator, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface InstallmentCalculatorProps {
  itemId: string;
  price: number;
  className?: string;
  onSuccess?: () => void;
  variant?: 'default' | 'minimal';
}

export function InstallmentCalculator({ 
  itemId, 
  price, 
  className,
  onSuccess,
  variant = 'default' 
}: InstallmentCalculatorProps) {
  const router = useRouter();
  const [months, setMonths] = useState(3);
  const minDownPayment = Math.floor(price * 0.2); // 20% minimum
  const [downPayment, setDownPayment] = useState(minDownPayment);
  const [isLoading, setIsLoading] = useState(false);

  const remainingAmount = price - downPayment;
  const monthlyPayment = Math.ceil(remainingAmount / months);

  const handleRequest = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/marketplace/${itemId}/request-installment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ downPayment, months }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to request plan');
      }

      toast.success('Installment plan requested successfully!');
      
      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/dashboard/installments');
      }
      
      router.refresh();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const Content = (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className={cn(variant === 'default' ? "text-card-foreground" : "text-foreground")}>
          Duration ({months} months)
        </Label>
        <div className="flex gap-2">
          {[3, 6, 9, 12].map((m) => (
            <Button
              key={m}
              variant={months === m ? "default" : "outline"}
              size="sm"
              onClick={() => setMonths(m)}
              className={cn(
                months === m 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-background text-foreground border-input hover:bg-accent hover:text-accent-foreground",
                 variant === 'default' && months !== m && "hover:bg-accent hover:text-accent-foreground border-border" 
              )}
            >
              {m} Months
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label className={cn(variant === 'default' ? "text-card-foreground" : "text-foreground")}>
          Down Payment (Min: {minDownPayment.toLocaleString()} DZD)
        </Label>
        <div className="flex items-center gap-4">
          <Slider
            value={[downPayment]}
            min={minDownPayment}
            max={price}
            step={100}
            onValueChange={(v) => setDownPayment(v[0])}
            className="flex-1"
          />
          <Input
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            className={cn(
              "w-24 text-foreground",
              variant === 'default' ? "bg-background border-input" : "bg-background border-input"
            )}
          />
        </div>
      </div>

      <div className={cn(
        "p-4 rounded-lg space-y-2",
        variant === 'default' ? "bg-muted/50 border border-border" : "bg-muted/50 border border-border"
      )}>
        <div className="flex justify-between text-sm">
          <span className={variant === 'default' ? "text-muted-foreground" : "text-muted-foreground"}>Total Price</span>
          <span className={variant === 'default' ? "text-foreground" : "text-foreground"}>{price.toLocaleString()} DZD</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className={variant === 'default' ? "text-muted-foreground" : "text-muted-foreground"}>Down Payment</span>
          <span className="text-green-500">-{downPayment.toLocaleString()} DZD</span>
        </div>
        <div className={cn(
          "border-t my-2 pt-2 flex justify-between font-bold",
          variant === 'default' ? "border-border" : "border-border"
        )}>
          <span className={variant === 'default' ? "text-foreground" : "text-foreground"}>Monthly Payment</span>
          <span className="text-primary text-lg">{monthlyPayment.toLocaleString()} DZD</span>
        </div>
      </div>

      <Button 
          className="w-full font-bold"
          onClick={handleRequest}
          disabled={isLoading}
      >
        {isLoading ? (
          "Processing..."
        ) : (
          <>
              Request Plan <CheckCircle2 className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </div>
  );

  if (variant === 'minimal') {
    return <div className={className}>{Content}</div>;
  }

  return (
    <Card className={cn("border-border bg-card text-card-foreground", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-card-foreground">
          <Calculator className="h-5 w-5 text-primary" />
          Request Payment Facility
        </CardTitle>
      </CardHeader>
      <CardContent>
        {Content}
      </CardContent>
    </Card>
  );
}
