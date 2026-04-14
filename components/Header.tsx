import Link from 'next/link';

export function Header({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tight text-primary">
          Rentow
        </Link>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{title}</p>
      </div>
    </header>
  );
}
