import { getSupportTicket } from "@/lib/actions/admin";
import SupportTicketChat from "@/components/admin/SupportTicketChat";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notFound } from "next/navigation";
import { MessageSquare, Clock, User } from "lucide-react";

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getSupportTicket(id);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{ticket.subject}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {ticket.user.name}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {format(new Date(ticket.createdAt), 'MMM d, yyyy HH:mm')}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline">{ticket.priority}</Badge>
          <Badge variant={ticket.status === 'OPEN' ? 'destructive' : 'secondary'}>{ticket.status}</Badge>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Original Message</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm">{ticket.description}</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <MessageSquare className="h-5 w-5" />
          Conversation
        </div>
        <SupportTicketChat ticket={ticket} />
      </div>
    </div>
  );
}
