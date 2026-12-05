import { Link } from 'react-router-dom';
import footer from '../content/layout/footer.json';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';
import { contact, mailHref, mapHref, socials, telHref } from '../lib/contact';

export default function Footer() {
  return (
    <footer className="grid-night bg-graphite text-white">
      <div className="wrap py-16">
        <p className="font-display text-[clamp(2.6rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.04em]">
          {footer.motto.split(' ').map((w, i) => (
            <span key={w} className={i === 1 ? 'text-signal' : ''}>{w} </span>
          ))}
        </p>
        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-white/70">{footer.blurb}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map((s) => (
                  <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg hover:bg-signal hover:text-graphite"><i className={s.icon} aria-hidden="true" /></a></li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label text-white/40">{footer.navLabel}</p>
            <ul className="mt-4 space-y-2">
              {[...nav.items, nav.help, nav.cta, { label: 'Privacy', to: '/privacy' }].map((i) => (
                <li key={i.to}><Link to={i.to} className="text-white/80 hover:text-signal">{i.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="label text-white/40">{footer.reachLabel}</p>
            <ul className="mt-4 space-y-3 text-white/80">
              {contact.phone && <li><a href={telHref(contact.phone)} className="hover:text-signal">{contact.phone}</a></li>}
              {contact.email && <li><a href={mailHref(contact.email)} className="break-all hover:text-signal">{contact.email}</a></li>}
              {contact.address && <li><a href={mapHref()} target="_blank" rel="noreferrer" className="hover:text-signal">{contact.address}</a></li>}
              <li className="flex items-center gap-2 font-semibold text-signal"><i className="ri-alarm-warning-line" aria-hidden="true" />{footer.emergency}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 font-mono text-[0.7rem] text-white/45 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {footer.note && <p>{footer.note}</p>}
        </div>
      </div>
    </footer>
  );
}
