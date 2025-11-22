import { useState } from 'react';
import Layout from '@/components/Layout';
import BillCard from '@/components/BillCard';
import AddBillModal from '@/components/AddBillModal';
import { Button } from '@/components/ui/button';
import { Plus, Receipt } from 'lucide-react';
import { mockBills } from '@/data/mockData';

const Bills = () => {
  const [addBillOpen, setAddBillOpen] = useState(false);

  return (
    <Layout>
      <div className="p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Your Bills</h1>
            <p className="text-muted-foreground">
              Manage and track all your recurring subscriptions
            </p>
          </div>
          <Button onClick={() => setAddBillOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Bill
          </Button>
        </div>

        {/* Bills Grid */}
        {mockBills.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-lg border border-border">
            <Receipt className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No bills yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
              Add your first bill to start tracking price changes and finding savings opportunities.
            </p>
            <Button onClick={() => setAddBillOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Your First Bill
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockBills.map((bill) => (
              <BillCard key={bill.id} bill={bill} />
            ))}
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center p-4 bg-card rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Total Bills</p>
            <p className="text-2xl font-bold font-heading">{mockBills.length}</p>
          </div>
          <div className="text-center p-4 bg-card rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Monthly Total</p>
            <p className="text-2xl font-bold font-heading text-primary">
              ${mockBills.reduce((sum, bill) => sum + bill.currentAmount, 0).toFixed(2)}
            </p>
          </div>
          <div className="text-center p-4 bg-card rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Yearly Total</p>
            <p className="text-2xl font-bold font-heading">
              ${(mockBills.reduce((sum, bill) => sum + bill.currentAmount, 0) * 12).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <AddBillModal open={addBillOpen} onOpenChange={setAddBillOpen} />
    </Layout>
  );
};

export default Bills;
