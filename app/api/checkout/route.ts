import { NextResponse } from 'next/server';
import { getProductById } from '@/lib/data';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
  const { productId } = await request.json();
  const product = getProductById(productId);

  if (!product) {
    return NextResponse.json({ error: 'Product not found.' }, { status: 404 });
  }

  if (!stripe) {
    return NextResponse.json({
      mode: 'mock',
      message: 'Stripe key missing. Mock checkout completed.',
      firstCharge: product.monthlyPrice + product.deposit,
      recurringMonthly: product.monthlyPrice,
    });
  }

  const customer = await stripe.customers.create({
    metadata: { source: 'rentow-mvp' },
  });

  return NextResponse.json({
    mode: 'live',
    customerId: customer.id,
    firstCharge: product.monthlyPrice + product.deposit,
    recurringMonthly: product.monthlyPrice,
  });
}
