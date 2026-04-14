import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BottomCTA } from '@/components/BottomCTA';
import { Header } from '@/components/Header';
import { getProductById } from '@/lib/data';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header title="Product" />
      <section className="page-content space-y-4">
        <div className="relative h-72 w-full overflow-hidden rounded-3xl">
          <Image src={product.image} alt={product.title} fill className="object-cover" />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-black leading-tight">{product.title}</h1>
          <p className="text-sm text-slate-500">{product.description}</p>
        </div>

        <div className="premium-card p-4">
          <p className="text-xs text-slate-500">Monthly access</p>
          <p className="text-5xl font-black tracking-tight text-slate-900">€{product.monthlyPrice}<span className="text-base font-medium text-slate-500">/mo</span></p>
        </div>

        <div className="premium-card space-y-2 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Duration</span>
            <span className="font-semibold">{product.durationMonths} months</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Total contract value</span>
            <span className="font-semibold">€{product.totalPrice}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Safety deposit</span>
            <span className="font-semibold">€{product.deposit}</span>
          </div>
        </div>

        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
          <p>✅ {product.verifiedOwner ? 'Verified owner' : 'Owner pending verification'}</p>
          <p>🔒 Secure monthly payment powered by Stripe</p>
          <p>📝 Static contract accepted at checkout confirmation</p>
        </div>
      </section>
      <BottomCTA href={`/checkout?productId=${product.id}`} label="Get it now" />
    </>
  );
}
