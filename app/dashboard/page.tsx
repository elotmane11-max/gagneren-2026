import Link from 'next/link';
import { Header } from '@/components/Header';
import { dashboardItems } from '@/lib/data';

export default function DashboardPage() {
  return (
    <>
      <Header title="My dashboard" />
      <section className="page-content space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black">Your active access plans</h1>
          <p className="text-sm text-slate-500">Track status, payments, and remaining duration.</p>
        </div>

        {dashboardItems.map((item) => (
          <article key={item.id} className="premium-card space-y-2 p-4">
            <h2 className="text-lg font-semibold">{item.productTitle}</h2>
            <p className="text-4xl font-black tracking-tight">€{item.monthlyPrice}<span className="text-base font-medium text-slate-500">/mo</span></p>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Remaining</span>
              <span className="font-semibold">{item.remainingMonths} months</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Next payment</span>
              <span className="font-semibold">{item.nextPaymentDate}</span>
            </div>
            <span
              className={`inline-block rounded-full px-2 py-1 text-xs font-semibold ${
                item.status === 'paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}
            >
              {item.status === 'paid' ? 'Paid' : 'Due soon'}
            </span>
          </article>
        ))}
      </section>
      <div className="cta-sticky">
        <Link
          href="/owner/add"
          className="flex h-12 w-full items-center justify-center rounded-2xl bg-primary font-semibold text-white shadow-[0_6px_20px_rgba(0,92,255,0.35)]"
        >
          Add a product as owner
        </Link>
      </div>
    </>
  );
}
