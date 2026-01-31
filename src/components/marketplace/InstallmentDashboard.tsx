"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  AlertCircle,
  XCircle,
  Loader2
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Image from 'next/image';

interface InstallmentPlan {
  id: string;
  status: string;
  totalAmount: number;
  downPayment: number;
  monthlyPayment: number;
  numberOfMonths: number;
  currentMonth: number;
  progress: number;
  paidPayments: number;
  totalPayments: number;
  createdAt: string;
  approvedAt?: string;
  marketplaceItem: {
    id: string;
    title: string;
    images: Array<{ url: string }>;
  };
  buyer: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
  seller: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
  nextPayment?: {
    id: string;
    amount: number;
    dueDate: string;
    monthNumber: number;
  };
  payments: {
    id: string;
    amount: number;
    dueDate: string;
    status: string;
    monthNumber: number;
  }[];
}

export default function InstallmentDashboard() {
  const [activeTab, setActiveTab] = useState<'buyer' | 'seller'>('buyer');
  const [plans, setPlans] = useState<InstallmentPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/installments?role=${activeTab}`);
      const data = await response.json();
      
      if (data.plans) {
        // Enhance plans with derived nextPayment
        const enhancedPlans = data.plans.map((plan: InstallmentPlan) => {
           const nextPayment = plan.payments.find((p) => p.status === 'PENDING');
           const paidCount = plan.payments.filter((p) => p.status === 'PAID').length;
           const progress = (paidCount / plan.numberOfMonths) * 100;
           
           return {
             ...plan,
             nextPayment,
             paidPayments: paidCount,
             totalPayments: plan.numberOfMonths,
             progress
           };
        });
        setPlans(enhancedPlans);
      }
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; icon: import('lucide-react').LucideIcon }> = {
      PENDING: { variant: 'secondary', icon: Clock },
      ACTIVE: { variant: 'default', icon: CreditCard },
      COMPLETED: { variant: 'default', icon: CheckCircle2 }, // 'success' variant might not exist in standard badge
      DEFAULTED: { variant: 'destructive', icon: AlertCircle },
      CANCELLED: { variant: 'outline', icon: XCircle },
    };

    const config = variants[status] || variants.PENDING;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const [selectedPayment, setSelectedPayment] = useState<{ planId: string, paymentId: string } | null>(null);
  const [paymentReference, setPaymentReference] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleApprove = async (planId: string) => {
    try {
      const response = await fetch(`/api/installments/${planId}/approve`, {
        method: 'PATCH'
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error('Error approving plan:', error);
    }
  };

  const handleReject = async (planId: string) => {
    try {
      const response = await fetch(`/api/installments/${planId}/reject`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Not approved at this time' })
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error('Error rejecting plan:', error);
    }
  };

  const handlePay = async () => {
    if (!selectedPayment) return;
    setSubmitting(true);
    try {
      const response = await fetch(`/api/installments/${selectedPayment.planId}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          paymentId: selectedPayment.paymentId,
          action: 'SUBMIT_PROOF',
          proofImage: paymentReference // Using reference as proof for now
        })
      });

      if (response.ok) {
        setPaymentReference('');
        setSelectedPayment(null);
        fetchPlans();
      }
    } catch (error) {
      console.error('Error submitting payment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmPayment = async (planId: string, paymentId: string) => {
    try {
      const response = await fetch(`/api/installments/${planId}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          paymentId,
          action: 'CONFIRM_PAYMENT'
        })
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
       console.error('Error confirming payment:', error);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* ... Headers ... */}
      <div>
        <h1 className="text-3xl font-bold">Installment Plans</h1>
        <p className="text-muted-foreground">
           Manage your payment plans and track progress
        </p>
      </div>

      <Dialog open={!!selectedPayment} onOpenChange={(open) => !open && setSelectedPayment(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Payment Proof</DialogTitle>
            <DialogDescription>
              Enter the transaction reference or details of your payment.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
             <div className="space-y-2">
                <Label htmlFor="reference">Transaction Reference</Label>
                <Input 
                  id="reference" 
                  placeholder="e.g. CCP 12345678" 
                  value={paymentReference}
                  onChange={(e) => setPaymentReference(e.target.value)}
                />
             </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedPayment(null)}>Cancel</Button>
            <Button onClick={handlePay} disabled={!paymentReference || submitting}>
              {submitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Submit Proof
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'buyer' | 'seller')}>
        {/* ... TabsList ... */}
        <TabsList>
          <TabsTrigger value="buyer">My Purchases</TabsTrigger>
          <TabsTrigger value="seller">My Sales</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="space-y-4 mt-6">
          {loading ? (
             <div className="flex items-center justify-center py-12">
               <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
             </div>
          ) : plans.length === 0 ? (
             <Card>
               <CardContent className="flex flex-col items-center justify-center py-12">
                 <CreditCard className="h-12 w-12 text-muted-foreground mb-4" />
                 <p className="text-muted-foreground">No installment plans found</p>
               </CardContent>
             </Card>
          ) : (
            plans.map((plan) => (
              <Card key={plan.id}>
                <CardHeader>
                    {/* ... Header Content ... */}
                    <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      {plan.marketplaceItem.images[0] && (
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                          <Image
                            src={plan.marketplaceItem.images[0].url}
                            alt={plan.marketplaceItem.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div>
                        <CardTitle className="text-xl">
                          {plan.marketplaceItem.title}
                        </CardTitle>
                        <CardDescription>
                          {activeTab === 'buyer' ? (
                            <>Seller: {plan.seller.name}</>
                          ) : (
                            <>Buyer: {plan.buyer.name}</>
                          )}
                        </CardDescription>
                      </div>
                    </div>
                    {getStatusBadge(plan.status)}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Progress Bar */}
                  {plan.status === 'ACTIVE' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Payment Progress</span>
                        <span className="font-medium">
                          {plan.paidPayments} / {plan.totalPayments} payments
                        </span>
                      </div>
                      <Progress value={plan.progress} className="h-2" />
                    </div>
                  )}

                  {/* Payment Breakdown Grid ... */}
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Amount</p>
                      <p className="font-semibold">{plan.totalAmount.toLocaleString()} DZD</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Down Payment</p>
                      <p className="font-semibold">{plan.downPayment.toLocaleString()} DZD</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Monthly</p>
                      <p className="font-semibold">{plan.monthlyPayment.toLocaleString()} DZD</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Duration</p>
                      <p className="font-semibold">{plan.numberOfMonths} months</p>
                    </div>
                  </div>

                  {/* Next Payment / Actions */}
                  {plan.nextPayment && plan.status === 'ACTIVE' && (
                    <>
                      <Separator />
                      <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Calendar className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">Next Payment</p>
                            <p className="text-sm text-muted-foreground">
                              Due {formatDistanceToNow(new Date(plan.nextPayment.dueDate), { addSuffix: true })}
                            </p>
                            {/* Show proof status if exists (need to add proofImage to nextPayment in fetchPlans) */}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">
                            {plan.nextPayment.amount.toLocaleString()} DZD
                          </p>
                          
                          {activeTab === 'buyer' && (
                            <Button 
                                size="sm" 
                                className="mt-2"
                                onClick={() => setSelectedPayment({ planId: plan.id, paymentId: plan.nextPayment!.id })}
                            >
                              Pay Now
                            </Button>
                          )}

                           {activeTab === 'seller' && (
                            <Button 
                                size="sm" 
                                className="mt-2"
                                onClick={() => handleConfirmPayment(plan.id, plan.nextPayment!.id)}
                            >
                              Confirm Payment
                            </Button>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Pending Approval Controls ... */}
                   {activeTab === 'seller' && plan.status === 'PENDING' && (
                    <>
                      <Separator />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleApprove(plan.id)}
                          className="flex-1"
                        >
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => handleReject(plan.id)}
                          variant="outline"
                          className="flex-1"
                        >
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </>
                  )}

                  {/* Metadata */}
                  <div className="text-xs text-muted-foreground">
                    Requested {formatDistanceToNow(new Date(plan.createdAt), { addSuffix: true })}
                    {plan.approvedAt && (
                      <> • Approved {formatDistanceToNow(new Date(plan.approvedAt), { addSuffix: true })}</>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

