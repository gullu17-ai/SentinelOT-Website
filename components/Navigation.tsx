'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Brand } from './SiteBrand';
import { Arrow, Close, Menu } from './Icons';
import { demoHref } from '@/lib/content';
const links = [['Product', '/product/'], ['Research', '/research/'], ['About', '/about/']];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}><div className="nav-shell shell">
    <Link className="brand" href="/" aria-label="SentinelOT home" onClick={() => setOpen(false)}><Brand /></Link>
    <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <Close size={18} /> : <Menu size={18} />}{open ? 'Close' : 'Menu'}</button>
    <nav id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>
      {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname.replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      <a href={demoHref} className="button small" onClick={() => setOpen(false)}>Request a demo <Arrow size={16} /></a>
    </nav>
  </div></header>;
}
