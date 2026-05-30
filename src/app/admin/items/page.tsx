import { getAllMarketplaceItems, deleteMarketplaceItem } from "@/lib/actions/admin";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";
import PaginationControls from "@/components/admin/PaginationControls";
import DeleteContentButton from "@/components/admin/DeleteContentButton";
import ExportCSVButton from "@/components/admin/ExportCSVButton";

interface PageProps {
  searchParams: { page?: string };
}

export default async function AdminMarketplaceItemsPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: items, totalPages } = await getAllMarketplaceItems(page);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Marketplace Items</h1>
          <p className="text-muted-foreground">
            Monitor and manage all marketplace listings.
          </p>
        </div>
        <ExportCSVButton data={items} filename="marketplace_items" />
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Seller</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No marketplace items found.
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-xs text-muted-foreground line-clamp-1">{item.description}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{item.seller.name}</span>
                      <span className="text-xs text-muted-foreground">@{item.seller.username}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {item.price.toLocaleString()} DA
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.status === 'ACTIVE' ? 'default' : 'secondary'}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(item.createdAt), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                       <Button variant="ghost" size="icon" asChild title="View on Marketplace">
                        <Link href={`/marketplace/item/${item.id}`} target="_blank">
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                      <DeleteContentButton type="item" id={item.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <PaginationControls
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/admin/items"
      />
    </div>
  );
}
