import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  ArrowLeft,
  AlertTriangle,
  Calendar,
  DollarSign,
  TrendingUp,
  Copy,
  CheckCircle2,
} from 'lucide-react';
import { format } from 'date-fns';
import {
  getBillById,
  getSnapshotsForBill,
  getAlertsForBill,
} from '@/data/mockData';
import { toast } from 'sonner';

const BillDetail = () => {
  const { id } = useParams<{ id: string }>();
  const bill = id ? getBillById(id) : null;
  const snapshots = id ? getSnapshotsForBill(id) : [];
  const alerts = id ? getAlertsForBill(id) : [];
  const unresolvedAlerts = alerts.filter(alert => !alert.resolved);

  const [negotiateDialogOpen, setNegotiateDialogOpen] = useState(false);
  const [savingsAmount, setSavingsAmount] = useState('');
  const [scriptCopied, setScriptCopied] = useState(false);

  if (!bill) {
    return (
      <Layout>
        <div className="p-6 md:p-8">
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold mb-2">Bill not found</h2>
            <Link to="/bills">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Bills
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  // Calculate price change info
  const sortedSnapshots = [...snapshots].sort(
    (a, b) => b.month.getTime() - a.month.getTime()
  );
  const latestSnapshot = sortedSnapshots[0];
  const previousSnapshot = sortedSnapshots[1];
  const priceChange =
    latestSnapshot && previousSnapshot
      ? latestSnapshot.amount - previousSnapshot.amount
      : 0;
  const priceChangePercent =
    previousSnapshot && previousSnapshot.amount > 0
      ? ((priceChange / previousSnapshot.amount) * 100).toFixed(1)
      : '0';

  // Negotiation script
  const negotiationScript = `Hi ${bill.providerName},

I've been a loyal customer since ${format(bill.createdAt, 'MMMM yyyy')}. I recently noticed my bill ${
    latestSnapshot?.isPromo === false && previousSnapshot?.isPromo === true
      ? `increased from $${previousSnapshot.amount.toFixed(2)} to $${latestSnapshot.amount.toFixed(2)} after my promotional period ended`
      : priceChange > 0
      ? `increased from $${previousSnapshot?.amount.toFixed(2)} to $${latestSnapshot?.amount.toFixed(2)}`
      : `is currently $${bill.currentAmount.toFixed(2)}`
  }.

I'd like to stay with ${bill.providerName}, but this rate is higher than I'd prefer. Are there any promotional rates or loyalty discounts you can offer me? I'd appreciate if we could work together to find a more affordable option.

Thank you for your help!`;

  const handleCopyScript = () => {
    navigator.clipboard.writeText(negotiationScript);
    setScriptCopied(true);
    toast.success('Script copied to clipboard!');
    setTimeout(() => setScriptCopied(false), 2000);
  };

  const handleMarkNegotiated = () => {
    if (!savingsAmount || parseFloat(savingsAmount) <= 0) {
      toast.error('Please enter a valid savings amount');
      return;
    }

    toast.success('Savings recorded!', {
      description: `Great job! You're saving $${savingsAmount}/month.`,
    });
    setNegotiateDialogOpen(false);
    setSavingsAmount('');
  };

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/bills">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold font-heading mb-1">
              {bill.providerName}
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{bill.category}</Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold font-heading text-primary">
              ${bill.currentAmount.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground">/month</p>
          </div>
        </div>

        {/* Alert Panel */}
        {unresolvedAlerts.length > 0 && (
          <Card className="border-warning bg-warning/5">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-warning/20">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Action Needed</h3>
                  {unresolvedAlerts.map((alert) => (
                    <p key={alert.id} className="text-sm text-muted-foreground mb-1">
                      • {alert.description}
                    </p>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bill Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Next Due Date</p>
                <p className="font-semibold">{format(bill.nextDueDate, 'MMM d, yyyy')}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10">
                <DollarSign className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Billing Cycle</p>
                <p className="font-semibold capitalize">{bill.billingCycle}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-lg ${
                  priceChange > 0 ? 'bg-warning/10' : 'bg-success/10'
                }`}
              >
                <TrendingUp
                  className={`h-5 w-5 ${
                    priceChange > 0 ? 'text-warning' : 'text-success'
                  }`}
                />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price Change</p>
                <p
                  className={`font-semibold ${
                    priceChange > 0 ? 'text-warning' : 'text-success'
                  }`}
                >
                  {priceChange > 0 ? '+' : ''}
                  {priceChangePercent}%
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>How to Fix This</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="negotiate">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="negotiate">Negotiate</TabsTrigger>
                <TabsTrigger value="switch">Switch Plan</TabsTrigger>
                <TabsTrigger value="cancel">Cancel</TabsTrigger>
              </TabsList>

              <TabsContent value="negotiate" className="space-y-4 mt-4">
                <p className="text-sm text-muted-foreground">
                  Use this pre-written script to negotiate a better rate with {bill.providerName}. 
                  Most providers have retention teams that can offer discounts to keep you as a customer.
                </p>

                <div className="relative">
                  <Textarea
                    value={negotiationScript}
                    readOnly
                    className="min-h-[200px] font-mono text-sm"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute top-2 right-2 gap-2"
                    onClick={handleCopyScript}
                  >
                    {scriptCopied ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Script
                      </>
                    )}
                  </Button>
                </div>

                <Button
                  className="w-full"
                  onClick={() => setNegotiateDialogOpen(true)}
                >
                  Mark as Negotiated
                </Button>
              </TabsContent>

              <TabsContent value="switch" className="space-y-4 mt-4">
                <p className="text-sm text-muted-foreground">
                  Consider switching to a different plan with {bill.providerName} or comparing 
                  alternatives from other providers. Many companies offer better rates for new 
                  customers or different service tiers.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Check if {bill.providerName} has any current promotions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Compare plans from competitors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Consider bundling services for a discount</span>
                  </li>
                </ul>
              </TabsContent>

              <TabsContent value="cancel" className="space-y-4 mt-4">
                <p className="text-sm text-muted-foreground">
                  If you're not getting value from this service, cancelling might be the best option.
                  Make sure to check for any cancellation fees or contract terms first.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Review your contract for early termination fees</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Check the cancellation process and timeline</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Consider if there's a free or cheaper alternative</span>
                  </li>
                </ul>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Price History */}
        <Card>
          <CardHeader>
            <CardTitle>Price History</CardTitle>
          </CardHeader>
          <CardContent>
            {snapshots.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                No price history available yet
              </p>
            ) : (
              <div className="space-y-3">
                {sortedSnapshots.map((snapshot, index) => {
                  const prevSnapshot = sortedSnapshots[index + 1];
                  const change = prevSnapshot
                    ? snapshot.amount - prevSnapshot.amount
                    : 0;

                  return (
                    <div
                      key={snapshot.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="font-medium">
                          {format(snapshot.month, 'MMMM yyyy')}
                        </p>
                        {snapshot.isPromo && (
                          <Badge variant="secondary" className="mt-1 text-xs">
                            Promotional Rate
                          </Badge>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">
                          ${snapshot.amount.toFixed(2)}
                        </p>
                        {change !== 0 && (
                          <p
                            className={`text-xs ${
                              change > 0 ? 'text-warning' : 'text-success'
                            }`}
                          >
                            {change > 0 ? '+' : ''}${change.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Negotiation Dialog */}
      <Dialog open={negotiateDialogOpen} onOpenChange={setNegotiateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record Your Savings</DialogTitle>
            <DialogDescription>
              Great job negotiating! Let's record how much you saved.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="savings">How much did you reduce your bill by?</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  id="savings"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="pl-7"
                  value={savingsAmount}
                  onChange={(e) => setSavingsAmount(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  /month
                </span>
              </div>
            </div>

            {savingsAmount && parseFloat(savingsAmount) > 0 && (
              <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                <p className="text-sm font-medium text-success mb-1">
                  Estimated yearly savings:
                </p>
                <p className="text-2xl font-bold text-success">
                  ${(parseFloat(savingsAmount) * 12).toFixed(2)}
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setNegotiateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleMarkNegotiated}>Record Savings</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default BillDetail;
