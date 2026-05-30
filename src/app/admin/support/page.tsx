import { getAllSupportTickets } from "@/lib/actions/admin";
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
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageSquare } from "lucide-react";
import PaginationControls from "@/components/admin/PaginationControls";

interface PageProps {
  searchParams: { page?: string };
}

export default async function SupportTicketsPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page || "1", 10);
  const { data: tickets, totalPages } = await getAllSupportTickets(page);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Tickets</h1>
        <p className="text-muted-foreground">
          Manage and respond to user inquiries.
        </p>
      </div>

      <div className="border rounded-lg bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Messages</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No support tickets found.
                </TableCell>
              </TableRow>
            ) : (
              tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">{ticket.subject}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{ticket.user.name}</span>
                      <span className="text-xs text-muted-foreground">{ticket.user.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        ticket.status === 'OPEN' ? 'destructive' : 
                        ticket.status === 'IN_PROGRESS' ? 'default' : 
                        'outline'
                      }
                    >
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`text-xs font-semibold ${
                      ticket.priority === 'URGENT' ? 'text-red-600' :
                      ticket.priority === 'HIGH' ? 'text-orange-600' :
                      'text-muted-foreground'
                    }`}>
                      {ticket.priority}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      {ticket._count.messages}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {format(new Date(ticket.createdAt), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/support/${ticket.id}`}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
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
        baseUrl="/admin/support"
      />
    </div>
  );
}
