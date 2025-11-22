import Layout from '@/components/Layout';
import SummaryCard from '@/components/SummaryCard';
import BillCard from '@/components/BillCard';
import AlertCard from '@/components/AlertCard';
import { Receipt, AlertTriangle, TrendingDown, DollarSign } from 'lucide-react';
import { mockBills, mockAlerts, mockSavingsEvents } from '@/data/mockData';

const Dashboard = () => {
  const activeBills = mockBills.length;
  const unresolvedAlerts = mockAlerts.filter(alert => !alert.resolved).length;
  const totalSavings = mockSavingsEvents.reduce((sum, event) => sum + event.amountSavedPerMonth, 0);
  const estimatedYearlySavings = totalSavings * 12;
  const avgBillAmount = mockBills.reduce((sum, bill) => sum + bill.currentAmount, 0) / mockBills.length;
  
  const recentAlerts = mockAlerts.slice(0, 4);
  const recentBills = mockBills.slice(0, 5);

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Track your bills and stay on top of price changes
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <SummaryCard
            title="Active Bills"
            value={activeBills}
            icon={Receipt}
            description="Currently tracking"
            colorClass="bg-primary"
          />
          <SummaryCard
            title="Unresolved Alerts"
            value={unresolvedAlerts}
            icon={AlertTriangle}
            description="Need attention"
            colorClass="bg-warning"
          />
          <SummaryCard
            title="Est. Yearly Savings"
            value={`$${estimatedYearlySavings.toFixed(0)}`}
            icon={TrendingDown}
            description="From negotiations"
            colorClass="bg-success"
          />
          <SummaryCard
            title="Avg. Bill Amount"
            value={`$${avgBillAmount.toFixed(2)}`}
            icon={DollarSign}
            description="Per month"
            colorClass="bg-accent"
          />
        </div>

        {/* Recent Alerts Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-heading">Recent Alerts</h2>
            <a href="/alerts" className="text-sm font-medium text-primary hover:underline">
              View all
            </a>
          </div>
          
          {recentAlerts.length === 0 ? (
            <div className="text-center py-12 bg-card rounded-lg border border-border">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">All clear!</h3>
              <p className="text-sm text-muted-foreground">
                No suspicious changes detected in your bills.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {recentAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          )}
        </div>

        {/* Bills At a Glance */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-heading">Bills At a Glance</h2>
            <a href="/bills" className="text-sm font-medium text-primary hover:underline">
              View all
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentBills.map((bill) => (
              <BillCard key={bill.id} bill={bill} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
