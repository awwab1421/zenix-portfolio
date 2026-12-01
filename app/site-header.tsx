'use client';

import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-header-logo" href="/" aria-label="ZENIX home">
        <img src="/images/zenix-logo.svg" alt="ZENIX" />
      </Link>
      <nav className="site-header-links" aria-label="Main navigation">
        <Link href="/work">Work <span>↗</span></Link>
        <Link href="/#collage">Collage</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <div className="site-header-location"><i /> DHAKA, BD</div>
    </header>
  );
}
