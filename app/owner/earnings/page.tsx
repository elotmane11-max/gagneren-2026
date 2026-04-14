import { Header } from '@/components/Header';

const earnings = {
  monthly: 624,
  activeContracts: 9,
  nextPayout: '2026-04-20',
};

export default function OwnerEarningsPage() {
  return (
    <>
      <Header title="Owner earnings" />
      <section className="page-content space-y-4">
        <h1 className="text-2xl font-black">Earnings dashboard</h1>

        <article className="premium-card p-4">
          <p className="text-xs text-slate-500">Estimated this month</p>
          <p className="text-5xl font-black tracking-tight">€{earnings.monthly}</p>
        </article>

        <article className="premium-card space-y-2 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Active contracts</span>
            <span className="font-semibold">{earnings.activeContracts}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Next payout</span>
            <span className="font-semibold">{earnings.nextPayout}</span>
          </div>
        </article>
      </section>
    </>
  );
}
