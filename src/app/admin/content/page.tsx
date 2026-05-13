import { getAllProblems, getAllMarketplaceItems } from "@/lib/actions/admin";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DeleteContentButton from "@/components/admin/DeleteContentButton";

export default async function ContentModerationPage() {
  const [problems, items] = await Promise.all([
    getAllProblems(),
    getAllMarketplaceItems(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Moderation</h1>
        <p className="text-muted-foreground">
          Manage forum problems and marketplace listings.
        </p>
      </div>

      <Tabs defaultValue="problems" className="w-full">
        <TabsList>
          <TabsTrigger value="problems">Problems ({problems.length})</TabsTrigger>
          <TabsTrigger value="items">Marketplace ({items.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="problems" className="mt-4">
          <div className="border rounded-lg bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Problem</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {problems.map((problem) => (
                  <TableRow key={problem.id}>
                    <TableCell className="max-w-[300px]">
                      <div className="flex flex-col">
                        <span className="font-medium truncate">{problem.title}</span>
                        <span className="text-xs text-muted-foreground truncate">{problem.slug}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{problem.author.name}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{problem.status}</Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(problem.createdAt), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell className="text-right">
                      <DeleteContentButton type="problem" id={problem.id} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="items" className="mt-4">
          <div className="border rounded-lg bg-background">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Seller</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-[300px]">
                      <div className="flex flex-col">
                        <span className="font-medium truncate">{item.title}</span>
                        <span className="text-xs text-muted-foreground truncate">{item.slug}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{item.seller.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono">{item.price.toLocaleString()} DA</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DeleteContentButton type="item" id={item.id} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
