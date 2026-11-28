import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';

function Mark() {
  return (
    <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#D4FF3A" />
      <circle cx="32" cy="32" r="19" fill="none" stroke="#121317" strokeWidth="3" opacity=".35" />
      <circle cx="32" cy="32" r="10" fill="none" stroke="#121317" strokeWidth="3" />
      <circle cx="32" cy="32" r="3.5" fill="#121317" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-graphite/100 shadow-[0_1px_0_rgba(255,255,255,.08)]' : 'bg-transparent'}`}>
        <div className="wrap flex h-[76px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 text-white" aria-label={`${site.name}, home`}>
            <Mark />
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight">{site.short}</span>
              <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/55 md:block">{site.name}</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.items.map((i) => (
              <NavLink key={i.to} to={i.to} className="rounded-full px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-signal">
                {i.label}
              </NavLink>
            ))}
            <Link to={nav.help.to} className="ml-2 rounded-full border border-signal/60 px-4 py-2 text-sm font-semibold text-signal hover:bg-signal hover:text-graphite">{nav.help.label}</Link>
            <Link to={nav.cta.to} className="btn-signal ml-2 !py-2.5">{nav.cta.label}</Link>
          </nav>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <i className={open ? 'ri-close-line' : 'ri-menu-line'} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-menu" hidden={!open} className="grid-night fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-graphite lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col gap-2 py-6">
          {[{ label: 'Home', to: '/' }, ...nav.items, nav.help].map((i, n) => (
            <NavLink key={i.to} to={i.to} end className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 font-display text-2xl font-semibold text-white aria-[current=page]:border-signal aria-[current=page]:text-signal">
              {i.label} <span className="font-mono text-xs text-white/40">{String(n + 1).padStart(2, '0')}</span>
            </NavLink>
          ))}
          <Link to={nav.cta.to} className="btn-signal mt-4 justify-center">{nav.cta.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
        </nav>
      </div>
    </>
  );
}
