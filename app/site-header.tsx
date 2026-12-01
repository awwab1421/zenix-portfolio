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
    <div className={`nav${compact ? ' is-compact' : ''}`}>
      <Link href="/#hero" className="brand" aria-label="ZENIX home">
        <span className="mark">
          <img src="/images/zenix-logo.svg" alt="" width="192" height="192" />
        </span>
        <span className="brand-word" aria-hidden="true">ZENIX</span>
      </Link>
      <nav className="links" aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/#collage">Collage</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </div>
  );
}
