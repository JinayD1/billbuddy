import { User, Bill, BillSnapshot, Alert, SavingsEvent } from '@/types';

// Mock user
export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Chen',
  email: 'alex.chen@email.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
};

// Mock bills
export const mockBills: Bill[] = [
  {
    id: 'bill-1',
    userId: 'user-1',
    providerName: 'Rogers Internet',
    category: 'Internet',
    currentAmount: 79.99,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-15'),
    createdAt: new Date('2023-06-01'),
  },
  {
    id: 'bill-2',
    userId: 'user-1',
    providerName: 'Bell Mobile',
    category: 'Phone',
    currentAmount: 65.00,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-20'),
    createdAt: new Date('2023-05-15'),
  },
  {
    id: 'bill-3',
    userId: 'user-1',
    providerName: 'Netflix',
    category: 'Streaming',
    currentAmount: 16.99,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-10'),
    createdAt: new Date('2023-03-01'),
  },
  {
    id: 'bill-4',
    userId: 'user-1',
    providerName: 'Spotify Premium',
    category: 'Streaming',
    currentAmount: 10.99,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-05'),
    createdAt: new Date('2023-04-10'),
  },
  {
    id: 'bill-5',
    userId: 'user-1',
    providerName: 'Adobe Creative Cloud',
    category: 'Software',
    currentAmount: 54.99,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-25'),
    createdAt: new Date('2023-07-01'),
  },
  {
    id: 'bill-6',
    userId: 'user-1',
    providerName: 'GoodLife Fitness',
    category: 'Gym',
    currentAmount: 45.00,
    billingCycle: 'monthly',
    nextDueDate: new Date('2024-01-01'),
    createdAt: new Date('2023-01-15'),
  },
];

// Mock bill snapshots (showing price changes over time)
export const mockBillSnapshots: BillSnapshot[] = [
  // Rogers Internet - showing promo end and price increase
  { id: 'snap-1-1', billId: 'bill-1', month: new Date('2023-06-01'), amount: 44.99, isPromo: true },
  { id: 'snap-1-2', billId: 'bill-1', month: new Date('2023-07-01'), amount: 44.99, isPromo: true },
  { id: 'snap-1-3', billId: 'bill-1', month: new Date('2023-08-01'), amount: 44.99, isPromo: true },
  { id: 'snap-1-4', billId: 'bill-1', month: new Date('2023-09-01'), amount: 79.99, isPromo: false },
  { id: 'snap-1-5', billId: 'bill-1', month: new Date('2023-10-01'), amount: 79.99, isPromo: false },
  { id: 'snap-1-6', billId: 'bill-1', month: new Date('2023-11-01'), amount: 79.99, isPromo: false },
  { id: 'snap-1-7', billId: 'bill-1', month: new Date('2023-12-01'), amount: 79.99, isPromo: false },

  // Bell Mobile - stable pricing
  { id: 'snap-2-1', billId: 'bill-2', month: new Date('2023-05-01'), amount: 65.00, isPromo: false },
  { id: 'snap-2-2', billId: 'bill-2', month: new Date('2023-06-01'), amount: 65.00, isPromo: false },
  { id: 'snap-2-3', billId: 'bill-2', month: new Date('2023-07-01'), amount: 65.00, isPromo: false },
  { id: 'snap-2-4', billId: 'bill-2', month: new Date('2023-08-01'), amount: 65.00, isPromo: false },
  { id: 'snap-2-5', billId: 'bill-2', month: new Date('2023-09-01'), amount: 65.00, isPromo: false },

  // Netflix - price increase
  { id: 'snap-3-1', billId: 'bill-3', month: new Date('2023-03-01'), amount: 14.99, isPromo: false },
  { id: 'snap-3-2', billId: 'bill-3', month: new Date('2023-04-01'), amount: 14.99, isPromo: false },
  { id: 'snap-3-3', billId: 'bill-3', month: new Date('2023-05-01'), amount: 14.99, isPromo: false },
  { id: 'snap-3-4', billId: 'bill-3', month: new Date('2023-06-01'), amount: 16.99, isPromo: false },
  { id: 'snap-3-5', billId: 'bill-3', month: new Date('2023-07-01'), amount: 16.99, isPromo: false },

  // Spotify - stable
  { id: 'snap-4-1', billId: 'bill-4', month: new Date('2023-04-01'), amount: 10.99, isPromo: false },
  { id: 'snap-4-2', billId: 'bill-4', month: new Date('2023-05-01'), amount: 10.99, isPromo: false },
  { id: 'snap-4-3', billId: 'bill-4', month: new Date('2023-06-01'), amount: 10.99, isPromo: false },

  // Adobe - promo end
  { id: 'snap-5-1', billId: 'bill-5', month: new Date('2023-07-01'), amount: 29.99, isPromo: true },
  { id: 'snap-5-2', billId: 'bill-5', month: new Date('2023-08-01'), amount: 29.99, isPromo: true },
  { id: 'snap-5-3', billId: 'bill-5', month: new Date('2023-09-01'), amount: 54.99, isPromo: false },
  { id: 'snap-5-4', billId: 'bill-5', month: new Date('2023-10-01'), amount: 54.99, isPromo: false },

  // Gym - stable
  { id: 'snap-6-1', billId: 'bill-6', month: new Date('2023-01-01'), amount: 45.00, isPromo: false },
  { id: 'snap-6-2', billId: 'bill-6', month: new Date('2023-02-01'), amount: 45.00, isPromo: false },
  { id: 'snap-6-3', billId: 'bill-6', month: new Date('2023-03-01'), amount: 45.00, isPromo: false },
];

// Mock alerts
export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    billId: 'bill-1',
    type: 'PROMO_END',
    title: 'Promo period ended',
    description: 'Rogers Internet increased from $44.99 to $79.99 after promo period ended (78% increase)',
    createdAt: new Date('2023-09-01'),
    resolved: false,
  },
  {
    id: 'alert-2',
    billId: 'bill-3',
    type: 'PRICE_INCREASE',
    title: 'Price increase detected',
    description: 'Netflix raised prices from $14.99 to $16.99 (13% increase)',
    createdAt: new Date('2023-06-01'),
    resolved: false,
  },
  {
    id: 'alert-3',
    billId: 'bill-5',
    type: 'PROMO_END',
    title: 'Promotional pricing ended',
    description: 'Adobe Creative Cloud increased from $29.99 to $54.99 after promo ended (83% increase)',
    createdAt: new Date('2023-09-01'),
    resolved: false,
  },
  {
    id: 'alert-4',
    billId: 'bill-6',
    type: 'INACTIVE_SUBSCRIPTION',
    title: 'Potentially unused subscription',
    description: 'No activity detected on GoodLife Fitness in the last 2 months',
    createdAt: new Date('2023-11-01'),
    resolved: true,
  },
];

// Mock savings events
export const mockSavingsEvents: SavingsEvent[] = [
  {
    id: 'saving-1',
    billId: 'bill-2',
    amountSavedPerMonth: 15.00,
    createdAt: new Date('2023-08-15'),
    description: 'Negotiated better rate with Bell Mobile',
  },
  {
    id: 'saving-2',
    billId: 'bill-6',
    amountSavedPerMonth: 45.00,
    createdAt: new Date('2023-11-20'),
    description: 'Cancelled unused gym membership',
  },
];

// Helper function to get bill by id
export const getBillById = (id: string): Bill | undefined => {
  return mockBills.find(bill => bill.id === id);
};

// Helper function to get snapshots for a bill
export const getSnapshotsForBill = (billId: string): BillSnapshot[] => {
  return mockBillSnapshots.filter(snapshot => snapshot.billId === billId);
};

// Helper function to get alerts for a bill
export const getAlertsForBill = (billId: string): Alert[] => {
  return mockAlerts.filter(alert => alert.billId === billId);
};

// Helper function to check if a bill has unresolved alerts
export const hasUnresolvedAlerts = (billId: string): boolean => {
  return mockAlerts.some(alert => alert.billId === billId && !alert.resolved);
};
