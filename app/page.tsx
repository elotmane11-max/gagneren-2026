import Link from 'next/link';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/data';

const filters = ['Popular', 'Gaming', 'Mobile', 'Laptop'];

export default function HomePage() {
  return (
    <>
      <div className="top-fade" />
      <Header title="Access now" />
      <section className="page-content relative z-10 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Access now. Decide later.</p>
          <h1 className="text-3xl font-black leading-tight text-slate-900">Premium products with monthly payments</h1>
          <p className="text-sm text-slate-500">From PS5 to MacBook. No big upfront payment.</p>
        </div>

        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {filters.map((filter, idx) => (
            <button
              key={filter}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                idx === 0 ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <article className="premium-card flex items-center justify-between p-4">
          <div>
            <p className="text-xs text-slate-500">Trusted platform</p>
            <p className="text-sm font-semibold text-slate-800">Verified owners · Secure deposit · Fast approval</p>
          </div>
          <Link href="/dashboard" className="text-sm font-semibold text-primary">
            My plans
          </Link>
        </article>

        <div className="space-y-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
