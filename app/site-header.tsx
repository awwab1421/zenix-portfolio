'use client';

import { useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { label: 'Work', href: '/work', mark: '↗' },
  { label: 'Collage', href: '/#collage', mark: '▦' },
  { label: 'About', href: '/#about', mark: '＋' },
  { label: 'Contact', href: '/#contact', mark: '↗' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [glare, setGlare] = useState({ x: '50%', y: '50%', opacity: 0 });

  const activeIndex = pathname === '/work' ? 0 : -1;

  function handleMove(event: MouseEvent<HTMLElement>) {
    const rect = navRef.current?.getBoundingClientRect();
    if (!rect) return;
    setGlare({
      x: `${event.clientX - rect.left}px`,
      y: `${event.clientY - rect.top}px`,
      opacity: 1,
    });
    navRef.current?.querySelectorAll<HTMLElement>('.kinetic-link').forEach((link) => {
      const itemRect = link.getBoundingClientRect();
      const dx = event.clientX - (itemRect.left + itemRect.width / 2);
      const dy = event.clientY - (itemRect.top + itemRect.height / 2);
      link.style.transform = `translate(${dx * 0.10}px, ${dy * 0.10}px)`;
    });
  }

  function resetMove() {
    setGlare((current) => ({ ...current, opacity: 0 }));
    navRef.current?.querySelectorAll<HTMLElement>('.kinetic-link').forEach((link) => {
      link.style.transform = '';
    });
  }

  return (
    <header className="site-header">
      <Link className="site-header-logo" href="/" aria-label="ZENIX home">
        <img src="/images/zenix-logo.svg" alt="ZENIX" />
      </Link>

      <nav
        ref={navRef}
        className={`kinetic-nav${open ? ' is-open' : ''}`}
        aria-label="Main navigation"
        onMouseMove={handleMove}
        onMouseEnter={handleMove}
        onMouseLeave={resetMove}
        style={{
          '--glare-x': glare.x,
          '--glare-y': glare.y,
          '--glare-opacity': glare.opacity,
        } as CSSProperties}
      >
        <div className="kinetic-links">
          {items.map((item, index) => (
            <Link
              className="kinetic-link"
              href={item.href}
              key={item.label}
              aria-current={activeIndex === index ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="kinetic-link-mark" aria-hidden="true">{item.mark}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
        <button
          className="kinetic-mobile-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={open ? 'is-rotated' : ''}>＋</span>
        </button>
      </nav>

      <div className="site-header-location"><i /> DHAKA, BD</div>
    </header>
  );
}
