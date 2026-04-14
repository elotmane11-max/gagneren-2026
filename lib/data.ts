import rawProducts from '@/data/products.json';
import { DashboardItem, Product } from './types';

export const products = rawProducts as Product[];

export const dashboardItems: DashboardItem[] = [
  {
    id: 'sub_1',
    productTitle: 'PlayStation 5 Slim',
    monthlyPrice: 49,
    remainingMonths: 8,
    nextPaymentDate: '2026-05-01',
    status: 'paid',
  },
  {
    id: 'sub_2',
    productTitle: 'MacBook Air M3',
    monthlyPrice: 79,
    remainingMonths: 11,
    nextPaymentDate: '2026-04-22',
    status: 'due',
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
