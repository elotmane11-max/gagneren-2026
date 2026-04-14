import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="premium-card overflow-hidden">
      <div className="relative h-48 w-full">
        <Image src={product.image} alt={product.title} fill className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
        <p className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2 py-1 text-xs font-semibold text-slate-700">
          {product.category}
        </p>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">{product.title}</h2>
          {product.verifiedOwner && (
            <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-primary">Verified</span>
          )}
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-500">Monthly access</p>
            <p className="text-4xl font-black tracking-tight text-slate-900">€{product.monthlyPrice}</p>
          </div>
          <p className="pb-1 text-sm text-slate-500">/month</p>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="flex h-11 w-full items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-white"
        >
          Get it now
        </Link>
      </div>
    </article>
  );
}
