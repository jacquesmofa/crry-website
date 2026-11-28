import { Link } from 'react-router-dom';
import page from '../content/pages/contact.json';
import nav from '../content/layout/nav.json';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { contact, mailHref, mapHref, telHref } from '../lib/contact';
import { canSend } from '../lib/forms';

export default function Contact() {
  const d = page.direct;
  const rows = [
    contact.phone && { icon: 'ri-phone-fill', label: d.phone, value: contact.phone, href: telHref(contact.phone) },
    contact.email && { icon: 'ri-mail-fill', label: d.email, value: contact.email, href: mailHref(contact.email) },
    contact.address && { icon: 'ri-map-pin-2-fill', label: d.address, value: contact.address, href: mapHref() },
  ].filter(Boolean) as { icon: string; label: string; value: string; href: string }[];
  return (
    <>
      <PageHero {...page.hero} />
      <section className="grid-paper py-20">
        <div className={`wrap grid gap-12 ${canSend ? 'lg:grid-cols-12' : ''}`}>
          <div className={canSend ? 'lg:col-span-5' : 'max-w-2xl'} data-reveal>
            <h2 className="text-4xl">{d.heading}</h2>
            {rows.length ? (
              <ul className="mt-8 space-y-3">
                {rows.map((r) => (
                  <li key={r.label}>
                    <a href={r.href} target={r.icon.includes('map') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-3xl border border-rule bg-white p-5 hover:border-radio">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-graphite text-xl text-signal"><i className={r.icon} aria-hidden="true" /></span>
                      <span><span className="label block text-steel">{r.label}</span><span className="mt-0.5 block break-words text-lg font-semibold">{r.value}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 rounded-3xl border border-rule bg-white p-6">
                <p className="text-lg text-steel">{d.none}</p>
                <Link to={nav.help.to} className="btn-dark mt-5">{nav.help.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
              </div>
            )}
          </div>
          {canSend && (
            <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
              <div className="rounded-3xl border border-rule bg-white p-6 md:p-8">
                <h2 className="text-3xl">{page.form.heading}</h2>
                <div className="mt-6"><ContactForm subject="Website message" choices={page.form.subjects} choiceLabel={page.form.subjectLabel} labels={page.form} /></div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
