import { getAllShops } from "@/lib/actions/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import ShopVerificationToggle from "@/components/admin/ShopVerificationToggle";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import PaginationControls from "@/components/admin/PaginationControls";

interface PageProps {
  searchParams: { page?: string };
}

export default async function ShopModerationPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: shops, totalPages } = await getAllShops(page);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shop Moderation</h1>
        <p className="text-muted-foreground">
          Verify and manage vendor storefronts.
        </p>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Business Name</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shops.map((shop) => (
              <TableRow key={shop.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{shop.businessName}</span>
                    <Link 
                      href={`/shops/${shop.slug || shop.user.username}`} 
                      target="_blank"
                      className="text-xs text-primary flex items-center gap-1 hover:underline"
                    >
                      View Live Shop <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm">{shop.user.email}</span>
                    <span className="text-xs text-muted-foreground">@{shop.user.username}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={shop.verified ? 'default' : 'outline'} className={shop.verified ? 'bg-emerald-500 hover:bg-emerald-600' : ''}>
                    {shop.verified ? 'Verified' : 'Pending'}
                  </Badge>
                </TableCell>
                <TableCell>
                  {format(new Date(shop.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                   <ShopVerificationToggle shopId={shop.id} initiallyVerified={shop.verified} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/admin/shops"
      />
    </div>
  );
}
