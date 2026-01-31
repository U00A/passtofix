'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function InstallmentsPage() {
  const { data: plans, isLoading, refetch } = useQuery({
    queryKey: ['installments'],
    queryFn: async () => {
      const res = await fetch('/api/installments');
      if (!res.ok) throw new Error('Failed to fetch installments');
      return res.json();
    }
  });

  const handleApprove = async (id: string) => {
    try {
      const res = await fetch(`/api/installments/${id}/approve`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to approve');
      toast.success('Plan approved');
      refetch();
    } catch (error) {
      toast.error('Approval failed');
    }
  };

  const handlePay = async (id: string) => {
    try {
      const res = await fetch(`/api/installments/${id}/pay`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to pay');
      toast.success('Payment recorded');
      refetch();
    } catch (error) {
      toast.error('Payment failed');
    }
  };

  if (isLoading) {
    return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const purchases = plans?.filter((p: any) => p.buyerId === p.sellerId ? false : true); // Logic note: fetching API returns items where user is buyer OR seller. Need specific logic. 
  // Actually the API doesn't tell us who WE are unless we check session. 
  // But for simple "My Purchases" vs "My Sales", we'd need the current user ID.
  // Since we don't have it easily in client without session provider, likely the API response should flag it? 
  // Or we assume the API returns objects populated.
  
  // Let's rely on checking if "I am the seller". 
  // Wait, `plans` contains `buyerId` and `sellerId`. but I don't know my ID.
  // I will just list ALL for now, or split by type if I could.
  // A better way: The Dashboard usually separates these.
  // For now, let's render a single list until I have user ID.
  
  return (
    <div className="container mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Payment Facilities</h1>
        <p className="text-muted-foreground">Manage your installment plans and payments.</p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Plans</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {plans?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No installment plans found.
            </div>
          )}
          
          {plans?.map((plan: any) => (
            <InstallmentCard 
              key={plan.id} 
              plan={plan} 
              onApprove={() => handleApprove(plan.id)}
              onPay={() => handlePay(plan.id)}
            />
          ))}
        </TabsContent>
        {/* Other tabs can filter client-side */}
      </Tabs>
    </div>
  );
}

function InstallmentCard({ plan, onApprove, onPay }: any) {
  const nextPayment = plan.payments.find((p: any) => p.status === 'PENDING');
  const progress = (plan.currentMonth / plan.numberOfMonths) * 100;

  return (
    <Card className="overflow-hidden border-white/10 bg-card">
      <div className="flex flex-col md:flex-row">
        {/* Item Image */}
        <div className="w-full md:w-48 h-32 md:h-auto relative bg-muted">
          {plan.marketplaceItem.images[0] ? (
            <Image 
              src={plan.marketplaceItem.images[0].url} 
              alt={plan.marketplaceItem.title}
              fill
              className="object-cover"
            />
          ) : (
             <div className="flex items-center justify-center h-full text-muted-foreground">No Image</div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold mb-1">{plan.marketplaceItem.title}</h3>
              <p className="text-sm text-muted-foreground">
                Total: {formatPrice(plan.totalAmount)} • {plan.numberOfMonths} Months
              </p>
            </div>
            <Badge variant={
                plan.status === 'ACTIVE' ? 'default' : 
                plan.status === 'COMPLETED' ? 'secondary' : 'outline'
            }>
                {plan.status}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Monthly Payment</span>
                <div className="font-semibold text-lg">{formatPrice(plan.monthlyPayment)}</div>
            </div>
            <div className="space-y-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Progress</span>
                <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-sm font-medium">{plan.currentMonth}/{plan.numberOfMonths}</span>
                </div>
            </div>
            <div className="space-y-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Next Due</span>
                <div className="font-semibold text-destructive flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {nextPayment ? format(new Date(nextPayment.dueDate), 'MMM d, yyyy') : 'Completed'}
                </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
             {plan.status === 'PENDING' && (
                 <Button onClick={onApprove} variant="outline" className="border-green-500/50 hover:bg-green-500/10 text-green-500">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve Request (Seller)
                 </Button>
             )}
             
             {plan.status === 'ACTIVE' && nextPayment && (
                 <Button onClick={onPay}>
                    Pay Monthly Installment
                 </Button>
             )}
          </div>
        </div>
      </div>
    </Card>
  );
}
