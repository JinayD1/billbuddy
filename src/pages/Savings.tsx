import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingDown, DollarSign, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import { mockSavingsEvents, getBillById } from '@/data/mockData';

const Savings = () => {
  const totalMonthlySavings = mockSavingsEvents.reduce(
    (sum, event) => sum + event.amountSavedPerMonth,
    0
  );
  const totalYearlySavings = totalMonthlySavings * 12;

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Savings</h1>
          <p className="text-muted-foreground">
            Track how much you've saved by negotiating and optimizing your bills
          </p>
        </div>

        {/* Savings Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-success to-success-light text-success-foreground">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium opacity-90 mb-2">Monthly Savings</p>
                  <h3 className="text-4xl font-bold font-heading">
                    ${totalMonthlySavings.toFixed(2)}
                  </h3>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/20">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
              <p className="text-sm opacity-80">
                {mockSavingsEvents.length} successful {mockSavingsEvents.length === 1 ? 'negotiation' : 'negotiations'}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary to-primary-light text-primary-foreground">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium opacity-90 mb-2">Yearly Savings</p>
                  <h3 className="text-4xl font-bold font-heading">
                    ${totalYearlySavings.toFixed(2)}
                  </h3>
                </div>
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/20">
                  <TrendingDown className="h-6 w-6" />
                </div>
              </div>
              <p className="text-sm opacity-80">
                Estimated annual impact
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Savings History */}
        <Card>
          <CardHeader>
            <CardTitle>Savings History</CardTitle>
          </CardHeader>
          <CardContent>
            {mockSavingsEvents.length === 0 ? (
              <div className="text-center py-12">
                <TrendingDown className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No savings yet</h3>
                <p className="text-sm text-muted-foreground">
                  Start negotiating your bills to track your savings here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockSavingsEvents.map((event) => {
                  const bill = getBillById(event.billId);
                  if (!bill) return null;

                  return (
                    <div
                      key={event.id}
                      className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-smooth"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-success/20 flex-shrink-0">
                        <CheckCircle2 className="h-5 w-5 text-success" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <div>
                            <h4 className="font-semibold">{bill.providerName}</h4>
                            <p className="text-sm text-muted-foreground">{event.description}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-lg font-bold text-success">
                              ${event.amountSavedPerMonth.toFixed(2)}/mo
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ${(event.amountSavedPerMonth * 12).toFixed(2)}/yr
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">
                          {format(event.createdAt, 'MMM d, yyyy')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Savings;
