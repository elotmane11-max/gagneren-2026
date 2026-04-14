import Link from 'next/link';
import { Header } from '@/components/Header';

export default function AddProductPage() {
  return (
    <>
      <Header title="Add product" />
      <section className="page-content space-y-4">
        <h1 className="text-2xl font-black">List your product in 1 minute</h1>
        <form className="premium-card space-y-3 p-4">
          <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Title" />
          <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Price per month" type="number" />
          <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Duration (months)" type="number" />
          <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Deposit" type="number" />
          <input className="h-12 w-full rounded-2xl border border-slate-200 px-4" placeholder="Image URL" />
        </form>
      </section>
      <div className="cta-sticky space-y-2">
        <button className="h-12 w-full rounded-2xl bg-primary font-semibold text-white shadow-[0_6px_20px_rgba(0,92,255,0.35)]">Publish product</button>
        <Link href="/owner/earnings" className="block text-center text-xs text-slate-500">
          View earnings dashboard
        </Link>
      </div>
    </>
  );
}
