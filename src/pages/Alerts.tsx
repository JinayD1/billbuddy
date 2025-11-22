import Layout from '@/components/Layout';
import AlertCard from '@/components/AlertCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle } from 'lucide-react';
import { mockAlerts } from '@/data/mockData';

const Alerts = () => {
  const unresolvedAlerts = mockAlerts.filter(alert => !alert.resolved);
  const resolvedAlerts = mockAlerts.filter(alert => alert.resolved);

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Alerts</h1>
          <p className="text-muted-foreground">
            Stay informed about price changes and subscription updates
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList>
            <TabsTrigger value="active">
              Active Alerts ({unresolvedAlerts.length})
            </TabsTrigger>
            <TabsTrigger value="resolved">
              Resolved ({resolvedAlerts.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {unresolvedAlerts.length === 0 ? (
              <div className="text-center py-16 bg-card rounded-lg border border-border">
                <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">All clear!</h3>
                <p className="text-sm text-muted-foreground">
                  No suspicious changes detected in your bills.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {unresolvedAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="resolved" className="space-y-4">
            {resolvedAlerts.length === 0 ? (
              <div className="text-center py-16 bg-card rounded-lg border border-border">
                <p className="text-sm text-muted-foreground">
                  No resolved alerts yet
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {resolvedAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Alerts;
