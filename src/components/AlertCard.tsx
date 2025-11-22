import { Alert, AlertType } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, TrendingUp, Clock, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { getBillById } from '@/data/mockData';
import { Link } from 'react-router-dom';

interface AlertCardProps {
  alert: Alert;
}

const alertConfig: Record<AlertType, { icon: any; color: string; bgColor: string }> = {
  PRICE_INCREASE: {
    icon: TrendingUp,
    color: 'text-warning',
    bgColor: 'bg-warning/10 text-warning border-warning/20',
  },
  PROMO_END: {
    icon: Clock,
    color: 'text-accent',
    bgColor: 'bg-accent/10 text-accent border-accent/20',
  },
  NEW_FEE: {
    icon: AlertTriangle,
    color: 'text-destructive',
    bgColor: 'bg-destructive/10 text-destructive border-destructive/20',
  },
  INACTIVE_SUBSCRIPTION: {
    icon: XCircle,
    color: 'text-secondary',
    bgColor: 'bg-secondary/10 text-secondary border-secondary/20',
  },
};

const AlertCard = ({ alert }: AlertCardProps) => {
  const bill = getBillById(alert.billId);
  const config = alertConfig[alert.type];
  const Icon = config.icon;

  if (!bill) return null;

  return (
    <Card className={`transition-smooth hover:shadow-card-hover ${alert.resolved ? 'opacity-60' : ''}`}>
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${config.color} bg-current/10 flex-shrink-0`}>
            <Icon className={`h-5 w-5 ${config.color}`} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Badge variant="outline" className={config.bgColor}>
                {alert.type.replace(/_/g, ' ')}
              </Badge>
              {alert.resolved && (
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  Resolved
                </Badge>
              )}
            </div>

            <h3 className="font-semibold text-base mb-1">{bill.providerName}</h3>
            <p className="text-sm text-foreground mb-2">{alert.description}</p>
            <p className="text-xs text-muted-foreground">
              {format(alert.createdAt, 'MMM d, yyyy')}
            </p>
          </div>

          {!alert.resolved && (
            <Link to={`/bills/${bill.id}`}>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AlertCard;
