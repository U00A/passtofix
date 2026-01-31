import { useState } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  Megaphone, 
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Ticket,
  TrendingUp,
  Clock,
  Percent,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { useStorefrontContext } from '@/contexts/StorefrontContext';
import { useDiscounts, useDeleteDiscount, useToggleDiscount, useDiscountStats, type DiscountCode } from '@/hooks/useDiscounts';
import { DiscountForm } from '@/components/marketing/DiscountForm';
import { StatsCard } from '@/components/analytics/StatsCard';

const AdminMarketing = () => {
  const { storefront } = useStorefrontContext();
  const [formOpen, setFormOpen] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<DiscountCode | null>(null);
  const [deletingDiscountId, setDeletingDiscountId] = useState<string | null>(null);

  const { data: discounts, isLoading } = useDiscounts({
    storefrontId: storefront?.id,
  });

  const { data: stats } = useDiscountStats(storefront?.id);
  const deleteDiscount = useDeleteDiscount();
  const toggleDiscount = useToggleDiscount();

  const handleEdit = (discount: DiscountCode) => {
    setEditingDiscount(discount);
    setFormOpen(true);
  };

  const handleDelete = () => {
    if (deletingDiscountId) {
      deleteDiscount.mutate(deletingDiscountId, {
        onSuccess: () => setDeletingDiscountId(null),
      });
    }
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingDiscount(null);
  };

  const getDiscountDisplay = (discount: DiscountCode) => {
    if (discount.type === 'percentage') {
      return `${discount.value}% off`;
    } else if (discount.type === 'fixed_amount') {
      return `${discount.value.toLocaleString()} DZD off`;
    } else {
      return 'Free Shipping';
    }
  };

  const isExpired = (discount: DiscountCode) => {
    return discount.expires_at && new Date(discount.expires_at) < new Date();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Marketing</h1>
          <p className="text-muted-foreground">Promote your store and products</p>
        </div>
        <Button onClick={() => setFormOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Discount
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Discounts"
          value={stats?.total || 0}
          icon={Ticket}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-500/10"
        />
        <StatsCard
          title="Active Discounts"
          value={stats?.active || 0}
          icon={Percent}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-500/10"
        />
        <StatsCard
          title="Total Redemptions"
          value={stats?.totalRedemptions || 0}
          icon={TrendingUp}
          iconColor="text-purple-600"
          iconBgColor="bg-purple-500/10"
        />
        <StatsCard
          title="Expired"
          value={stats?.expired || 0}
          icon={Clock}
          iconColor="text-orange-600"
          iconBgColor="bg-orange-500/10"
        />
      </div>

      {/* Discount Codes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Discount Codes</CardTitle>
          <CardDescription>Create and manage discount codes for your store</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : !discounts || discounts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Ticket className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="font-semibold mb-1">No discount codes yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create your first discount code to attract customers
              </p>
              <Button onClick={() => setFormOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Discount
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Uses</TableHead>
                    <TableHead>Min. Purchase</TableHead>
                    <TableHead>Valid Until</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {discounts.map((discount) => (
                    <TableRow key={discount.id}>
                      <TableCell>
                        <code className="font-mono font-bold bg-muted px-2 py-1 rounded">
                          {discount.code}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{getDiscountDisplay(discount)}</Badge>
                      </TableCell>
                      <TableCell>
                        {discount.current_uses} / {discount.max_uses || '∞'}
                      </TableCell>
                      <TableCell>
                        {discount.min_purchase_amount > 0 
                          ? `${discount.min_purchase_amount.toLocaleString()} DZD`
                          : '-'
                        }
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {discount.expires_at 
                          ? format(new Date(discount.expires_at), 'MMM d, yyyy')
                          : 'No expiry'
                        }
                      </TableCell>
                      <TableCell>
                        {isExpired(discount) ? (
                          <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/20">
                            Expired
                          </Badge>
                        ) : discount.is_active ? (
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-gray-500/10 text-gray-600 border-gray-500/20">
                            Inactive
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={discount.is_active}
                          onCheckedChange={(checked) => toggleDiscount.mutate({ id: discount.id, is_active: checked })}
                          disabled={isExpired(discount)}
                        />
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(discount)}>
                              <Pencil className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => setDeletingDiscountId(discount.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Coming Soon Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-dashed">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <Mail className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Email Campaigns</CardTitle>
                <CardDescription>Coming Soon</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Create and send email campaigns to your customers. Announce new products, promotions, and more.
            </p>
          </CardContent>
        </Card>

        <Card className="border-dashed">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                <MessageSquare className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">SMS Marketing</CardTitle>
                <CardDescription>Coming Soon</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Reach customers directly with SMS notifications for order updates, promotions, and special offers.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Discount Form Dialog */}
      {storefront && (
        <DiscountForm
          open={formOpen}
          onOpenChange={handleCloseForm}
          discount={editingDiscount}
          storefrontId={storefront.id}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingDiscountId} onOpenChange={(open) => !open && setDeletingDiscountId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Discount Code?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The discount code will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminMarketing;
