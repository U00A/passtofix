import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ElementType;
  iconColor?: string;
  iconBgColor?: string;
  suffix?: string;
  loading?: boolean;
}

export const StatsCard = ({
  title,
  value,
  change,
  icon: Icon,
  iconColor = 'text-primary',
  iconBgColor = 'bg-primary/10',
  suffix,
  loading = false,
}: StatsCardProps) => {
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline gap-2">
              {loading ? (
                <div className="h-8 w-24 bg-muted animate-pulse rounded" />
              ) : (
                <>
                  <h3 className="text-2xl font-bold tracking-tight">
                    {typeof value === 'number' ? value.toLocaleString() : value}
                    {suffix && <span className="text-lg font-normal text-muted-foreground ml-1">{suffix}</span>}
                  </h3>
                  {change !== undefined && (
                    <span className={cn(
                      'flex items-center text-xs font-medium',
                      isPositive ? 'text-emerald-600' : 'text-red-600'
                    )}>
                      {isPositive ? (
                        <ArrowUpRight className="h-3 w-3 mr-0.5" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 mr-0.5" />
                      )}
                      {Math.abs(change).toFixed(1)}%
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
          <div className={cn(
            'flex h-12 w-12 items-center justify-center rounded-xl',
            iconBgColor
          )}>
            <Icon className={cn('h-6 w-6', iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
