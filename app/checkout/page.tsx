'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { StepPill } from '@/components/StepPill';
import { getProductById, products } from '@/lib/data';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const selectedProduct = useMemo(() => {
    const pid = searchParams.get('productId');
    return (pid && getProductById(pid)) || products[0];
  }, [searchParams]);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [agreeContract, setAgreeContract] = useState(false);

  async function handleNext() {
    if (step < 3) {
      setStep((s) => s + 1);
      return;
    }

    if (!agreeContract) {
      return;
    }

    setLoading(true);
    await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: selectedProduct.id }),
    });
    setLoading(false);
    setDone(true);
  }

  const disabled = loading || done || (step === 3 && !agreeContract);

  return (
    <>
      <Header title="Checkout" />
      <section className="page-content space-y-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
          Your item is reserved for 09:42
        </div>

        <div className="flex gap-2">
          <StepPill label="1. Info" active={step === 1} />
          <StepPill label="2. Pay" active={step === 2} />
          <StepPill label="3. Start" active={step === 3} />
        </div>

        <div className="premium-card p-4">
          <p className="text-xs text-slate-500">You are getting</p>
          <p className="text-lg font-semibold">{selectedProduct.title}</p>
          <p className="text-4xl font-black tracking-tight text-slate-900">
            €{selectedProduct.monthlyPrice}
            <span className="text-base font-medium text-slate-500">/mo</span>
          </p>
          <div className="mt-2 space-y-1 text-sm text-slate-600">
            <p>Today: €{selectedProduct.monthlyPrice + selectedProduct.deposit}</p>
            <p>Includes first month + refundable deposit</p>
          </div>
        </div>

        {step === 1 && (
          <div className="premium-card space-y-3 p-4">
            <p className="text-sm font-semibold">Who should receive it?</p>
            <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Full name" />
            <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Email" type="email" />
            <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">Takes less than 10 seconds.</div>
          </div>
        )}

        {step === 2 && (
          <div className="premium-card space-y-3 p-4 text-sm text-slate-700">
            <button className="h-11 w-full rounded-2xl bg-black font-semibold text-white">Express Pay</button>
            <div className="text-center text-xs text-slate-400">or pay by card</div>
            <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Card number" />
            <div className="grid grid-cols-2 gap-2">
              <input className="h-12 rounded-2xl border border-slate-200 px-4" placeholder="MM/YY" />
              <input className="h-12 rounded-2xl border border-slate-200 px-4" placeholder="CVC" />
            </div>
            <p className="text-xs text-slate-500">🔒 3D secure · encrypted by Stripe</p>
          </div>
        )}

        {step === 3 && (
          <div className="premium-card space-y-3 p-4 text-sm">
            <p className="font-semibold">Review & start access</p>
            <p>• Monthly subscription starts right after payment.</p>
            <p>• Deposit protects the owner and is refundable.</p>
            <p>• Buyout option is available anytime from dashboard.</p>
            <label className="flex items-start gap-2 rounded-2xl bg-slate-50 p-3">
              <input
                type="checkbox"
                checked={agreeContract}
                onChange={(e) => setAgreeContract(e.target.checked)}
                className="mt-1"
              />
              <span>I accept the rental contract and recurring monthly payment authorization.</span>
            </label>
          </div>
        )}

        {done && (
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            Confirmed. You're in 🎉 Your contract and receipt are in your inbox.
          </div>
        )}
      </section>
      <div className="cta-sticky space-y-2">
        <button
          onClick={handleNext}
          disabled={disabled}
          className="h-12 w-full rounded-2xl bg-primary text-base font-semibold text-white shadow-[0_6px_20px_rgba(0,92,255,0.35)] disabled:opacity-60"
        >
          {done ? 'Confirmed' : loading ? 'Processing…' : step === 3 ? 'Start access now' : 'Continue'}
        </button>
        <Link href="/dashboard" className="block text-center text-xs text-slate-500">
          Prefer later? View dashboard
        </Link>
      </div>
    </>
  );
}
