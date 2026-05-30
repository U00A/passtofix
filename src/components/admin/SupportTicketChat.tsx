"use client";

import { useState } from "react";
import { addTicketMessage, updateTicketStatus } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";
import { toast } from "sonner";
import { Send, CheckCircle2, RotateCcw, Loader2 } from "lucide-react";
import { TicketStatus, SupportTicket, TicketMessage, User } from "@prisma/client";

type TicketMessageWithSender = TicketMessage & {
  sender: Partial<User>;
};

type SupportTicketWithMessages = SupportTicket & {
  messages: TicketMessageWithSender[];
};

interface SupportTicketChatProps {
  ticket: SupportTicketWithMessages;
}

export default function SupportTicketChat({ ticket }: SupportTicketChatProps) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await addTicketMessage(ticket.id, content);
      setContent("");
      toast.success("Message sent");
    } catch (error) {
      toast.error("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: TicketStatus) => {
    setStatusLoading(true);
    try {
      await updateTicketStatus(ticket.id, newStatus);
      toast.success(`Ticket marked as ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    } finally {
      setStatusLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {ticket.messages.map((message) => (
          <div 
            key={message.id}
            className={`flex gap-4 ${message.isAdmin ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <Avatar className="h-8 w-8 mt-1">
              <AvatarImage src={message.sender.image || undefined} />
              <AvatarFallback>{message.sender.name?.[0]}</AvatarFallback>
            </Avatar>
            <div className={`flex flex-col max-w-[80%] ${message.isAdmin ? 'items-end' : 'items-start'}`}>
              <div className={`rounded-2xl px-4 py-2 text-sm ${
                message.isAdmin 
                  ? 'bg-primary text-primary-foreground rounded-tr-none' 
                  : 'bg-muted rounded-tl-none'
              }`}>
                {message.content}
              </div>
              <span className="text-[10px] text-muted-foreground mt-1 px-1">
                {format(new Date(message.createdAt), 'HH:mm')}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t">
        <form onSubmit={handleSendMessage} className="space-y-4">
          <Textarea 
            placeholder="Type your reply here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              {ticket.status !== 'CLOSED' ? (
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  disabled={statusLoading}
                  onClick={() => handleStatusChange(TicketStatus.CLOSED)}
                >
                  {statusLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CheckCircle2 className="h-4 w-4 mr-2" />}
                  Close Ticket
                </Button>
              ) : (
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  disabled={statusLoading}
                  onClick={() => handleStatusChange(TicketStatus.OPEN)}
                >
                  {statusLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <RotateCcw className="h-4 w-4 mr-2" />}
                  Reopen Ticket
                </Button>
              )}
            </div>
            <Button type="submit" disabled={loading || !content.trim()}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
              Send Reply
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
