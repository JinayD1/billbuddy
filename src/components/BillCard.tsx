import { Bill } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { hasUnresolvedAlerts } from '@/data/mockData';
import { Link } from 'react-router-dom';

interface BillCardProps {
  bill: Bill;
}

const categoryColors: Record<string, string> = {
  Internet: 'bg-primary/10 text-primary',
  Phone: 'bg-accent/10 text-accent',
  Streaming: 'bg-success/10 text-success',
  Software: 'bg-warning/10 text-warning',
  Gym: 'bg-secondary/10 text-secondary',
  Insurance: 'bg-destructive/10 text-destructive',
  Utilities: 'bg-muted-foreground/10 text-muted-foreground',
  Other: 'bg-muted-foreground/10 text-muted-foreground',
};

const BillCard = ({ bill }: BillCardProps) => {
  const hasAlerts = hasUnresolvedAlerts(bill.id);

  return (
    <Link to={`/bills/${bill.id}`}>
      <Card className="transition-smooth hover:shadow-card-hover cursor-pointer">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{bill.providerName}</h3>
                {hasAlerts && (
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-warning/20">
                    <AlertCircle className="h-4 w-4 text-warning" />
                  </div>
                )}
              </div>
              <Badge variant="secondary" className={categoryColors[bill.category]}>
                {bill.category}
              </Badge>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold font-heading text-primary">
                ${bill.currentAmount.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3 pt-3 border-t border-border">
            <Calendar className="h-4 w-4" />
            <span>Next due: {format(bill.nextDueDate, 'MMM d, yyyy')}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BillCard;
