import { format } from 'date-fns';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  CreditCard,
  RefreshCw,
  Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OrderTimelineEvent } from '@/hooks/useOrders';

interface OrderTimelineProps {
  events: OrderTimelineEvent[];
}

const eventConfig: Record<string, { icon: React.ElementType; color: string }> = {
  created: { icon: Package, color: 'text-blue-500 bg-blue-500/10' },
  confirmed: { icon: CheckCircle, color: 'text-green-500 bg-green-500/10' },
  processing: { icon: RefreshCw, color: 'text-indigo-500 bg-indigo-500/10' },
  shipped: { icon: Truck, color: 'text-purple-500 bg-purple-500/10' },
  delivered: { icon: CheckCircle, color: 'text-emerald-500 bg-emerald-500/10' },
  cancelled: { icon: XCircle, color: 'text-red-500 bg-red-500/10' },
  refunded: { icon: RefreshCw, color: 'text-gray-500 bg-gray-500/10' },
  note_added: { icon: MessageSquare, color: 'text-amber-500 bg-amber-500/10' },
  status_changed: { icon: Clock, color: 'text-slate-500 bg-slate-500/10' },
  payment_received: { icon: CreditCard, color: 'text-green-500 bg-green-500/10' },
};

export const OrderTimeline = ({ events }: OrderTimelineProps) => {
  if (!events || events.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No timeline events yet
      </div>
    );
  }

  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <div className="space-y-4">
      {sortedEvents.map((event, index) => {
        const config = eventConfig[event.event_type] || eventConfig.status_changed;
        const Icon = config.icon;
        const isLast = index === sortedEvents.length - 1;

        return (
          <div key={event.id} className="relative flex gap-4">
            {/* Connector line */}
            {!isLast && (
              <div className="absolute left-5 top-10 h-full w-px bg-border" />
            )}
            
            {/* Icon */}
            <div className={cn(
              'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
              config.color
            )}>
              <Icon className="h-5 w-5" />
            </div>
            
            {/* Content */}
            <div className="flex-1 pb-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-sm">{event.description}</p>
                  {event.created_by && (
                    <p className="text-xs text-muted-foreground">by {event.created_by}</p>
                  )}
                </div>
                <time className="text-xs text-muted-foreground whitespace-nowrap">
                  {format(new Date(event.created_at), 'MMM d, h:mm a')}
                </time>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
