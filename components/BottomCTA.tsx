import Link from 'next/link';

export function BottomCTA({ href, label }: { href: string; label: string }) {
  return (
    <div className="cta-sticky">
      <Link
        href={href}
        className="flex h-12 w-full items-center justify-center rounded-2xl bg-primary text-base font-semibold text-white shadow-[0_6px_20px_rgba(0,92,255,0.35)]"
      >
        {label}
      </Link>
    </div>
  );
}
