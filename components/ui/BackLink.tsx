import Link from 'next/link';

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-2 text-ks-subtle hover:text-ks-fg">
      <span className="transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true">
        ←
      </span>
      <span className="text-label">{label}</span>
    </Link>
  );
}
