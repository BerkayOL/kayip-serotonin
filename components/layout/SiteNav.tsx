'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { artist } from '@/data/artist';

const navLinks = [
  { href: '/music', label: 'Müzik' },
  { href: '/story', label: 'Hikâye' },
  { href: '/press', label: 'Basın' },
  { href: '/contact', label: 'İletişim' },
];

/** Page regions made inert while the full-screen mobile menu is open. */
const BACKGROUND_REGION_IDS = ['main-content', 'site-footer', 'audio-player'];

export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef(false);

  // Modal behaviour: focus moves into the menu, the page behind it is inert,
  // and focus returns to the toggle on close (not after following a link).
  useEffect(() => {
    const regions = BACKGROUND_REGION_IDS.map((id) => document.getElementById(id));
    regions.forEach((region) => region?.toggleAttribute('inert', isOpen));
    if (isOpen) {
      returnFocusRef.current = true;
      menuRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    } else if (returnFocusRef.current) {
      returnFocusRef.current = false;
      toggleRef.current?.focus();
    }
    return () => regions.forEach((region) => region?.removeAttribute('inert'));
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      <header
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 bg-ks-bg border-b border-ks-border"
      >
        <nav
          aria-label="Ana navigasyon"
          className="ks-container flex items-center justify-between h-16"
        >
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Kayıp Serotonin — Ana sayfaya git"
          >
            <Image
              src={artist.logoSmall}
              alt={artist.logoAlt}
              width={34}
              height={34}
              className="opacity-90 group-hover:opacity-100 transition-opacity duration-200"
              priority
            />
            <span
              className="font-display text-base tracking-wide leading-none text-ks-fg"
            >
              Kayıp Serotonin
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6 list-none m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-label inline-flex min-h-11 items-center text-ks-muted transition-colors duration-200 hover:text-ks-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-[6px] cursor-pointer"
          >
            <span className={['block w-6 h-px bg-ks-fg transition-transform duration-300', isOpen ? 'translate-y-[7px] rotate-45' : ''].join(' ')} />
            <span className={['block w-6 h-px bg-ks-fg transition-opacity duration-300', isOpen ? 'opacity-0' : ''].join(' ')} />
            <span className={['block w-6 h-px bg-ks-fg transition-transform duration-300', isOpen ? '-translate-y-[7px] -rotate-45' : ''].join(' ')} />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay
          P4 Fix: visibility:hidden when closed removes the fixed inset-0 element
          from the compositor active layer list. opacity-0 alone keeps the layer
          alive. visibility:hidden lets the browser discard the compositing layer.
          Screen readers correctly handle visibility:hidden on aria-modal dialogs. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-label="Navigasyon menüsü"
        aria-modal="true"
        className={[
          'fixed inset-0 z-[45] bg-ks-bg flex flex-col justify-center duration-300',
          // Visibility flips instantly on open (so focus can move in) and is
          // transitioned only on close (so the fade-out stays visible).
          isOpen
            ? 'opacity-100 visible pointer-events-auto transition-opacity'
            : 'opacity-0 invisible pointer-events-none transition-[opacity,visibility]',
        ].join(' ')}
      >
        <nav className="ks-container">
          <ul className="list-none m-0 p-0 flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => {
                    returnFocusRef.current = false;
                    setIsOpen(false);
                  }}
                  className="text-display-md text-ks-fg hover:text-ks-accent-text"
                  // Staggered entrance; the per-link delay has to be computed.
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateY(0)' : 'translateY(1rem)',
                    transition: `color 200ms ease, opacity 200ms ease ${i * 60}ms, transform 200ms ease ${i * 60}ms`,
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
