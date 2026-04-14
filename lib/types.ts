export type Product = {
  id: string;
  title: string;
  monthlyPrice: number;
  durationMonths: number;
  totalPrice: number;
  deposit: number;
  image: string;
  verifiedOwner: boolean;
  category: string;
  description: string;
};

export type DashboardItem = {
  id: string;
  productTitle: string;
  monthlyPrice: number;
  remainingMonths: number;
  nextPaymentDate: string;
  status: 'paid' | 'due';
};
