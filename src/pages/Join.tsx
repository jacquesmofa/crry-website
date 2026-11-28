import page from '../content/pages/join.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Join() {
  const d = site.donate;
  return (
    <>
      <PageHero {...page.hero} />
      <section className="grid-paper py-24">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-2">
            {page.paths.map((p, i) => (
              <li key={p.code} data-reveal data-reveal-delay={String((i % 2) + 1)} className="hud rounded-3xl border border-rule bg-white p-8 text-radio md:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-graphite text-2xl text-signal"><i className={p.icon} aria-hidden="true" /></span>
                  <span className="font-display text-5xl font-extrabold text-rule">{p.code}</span>
                </div>
                <h2 className="mt-6 text-3xl text-graphite">{p.title}</h2>
                <p className="label mt-2 text-radio">{p.who}</p>
                <p className="mt-4 text-steel">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="donate" className="scroll-mt-20 bg-signal py-16">
        <div className="wrap grid gap-6 md:grid-cols-12 md:items-center" data-reveal>
          <h2 className="text-[clamp(2.1rem,4vw,3.2rem)] md:col-span-5">{d.heading}</h2>
          <div className="md:col-span-7">
            <p className="text-lg">{d.text}</p>
            {d.link ? (
              <a href={d.link} target="_blank" rel="noreferrer" className="btn-dark mt-6">{d.linkLabel} <i className="ri-arrow-right-up-line" aria-hidden="true" /></a>
            ) : (
              <p className="mt-5 font-semibold">
                {d.fallback}{' '}
                {contact.phone && <a className="underline" href={telHref(contact.phone)}>{contact.phone}</a>}
                {contact.email && <> {contact.phone && '· '}<a className="underline" href={mailHref(contact.email)}>{contact.email}</a></>}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="grid-night bg-graphite py-24 text-white">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 className="text-[clamp(2.1rem,4vw,3.2rem)]">{page.form.heading}</h2>
            <p className="mt-4 text-white/70">{page.form.text}</p>
          </div>
          <div className="lg:col-span-8" data-reveal data-reveal-delay="1">
            <ContactForm dark subject="Join the crew" choices={page.form.interests} choiceLabel={page.form.interestLabel} labels={page.form} />
          </div>
        </div>
      </section>
    </>
  );
}
