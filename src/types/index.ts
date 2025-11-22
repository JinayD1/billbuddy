export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Bill {
  id: string;
  userId: string;
  providerName: string;
  category: 'Internet' | 'Phone' | 'Streaming' | 'Software' | 'Gym' | 'Insurance' | 'Utilities' | 'Other';
  currentAmount: number;
  billingCycle: 'monthly';
  nextDueDate: Date;
  createdAt: Date;
}

export interface BillSnapshot {
  id: string;
  billId: string;
  month: Date;
  amount: number;
  isPromo: boolean;
}

export type AlertType = 'PRICE_INCREASE' | 'PROMO_END' | 'NEW_FEE' | 'INACTIVE_SUBSCRIPTION';

export interface Alert {
  id: string;
  billId: string;
  type: AlertType;
  title: string;
  description: string;
  createdAt: Date;
  resolved: boolean;
}

export interface SavingsEvent {
  id: string;
  billId: string;
  amountSavedPerMonth: number;
  createdAt: Date;
  description: string;
}
