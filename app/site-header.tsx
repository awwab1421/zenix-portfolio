'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function SiteHeader() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const update = () => setCompact(window.scrollY > 72);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={`site-header${compact ? ' is-compact' : ''}`}>
      <Link className="site-header-brand" href="/" aria-label="ZENIX home">
        <span className="site-header-mark">
          <img src="/images/zenix-logo.svg" alt="" />
        </span>
        <span className="site-header-word" aria-hidden="true">ZENIX</span>
      </Link>
      <nav className="site-header-links" aria-label="Main navigation">
        <Link href="/work">Work</Link>
        <Link href="/#collage">Collage</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
