import { Link } from 'react-router-dom';
import page from '../content/pages/help.json';
import PageHero from '../components/PageHero';

export default function Help() {
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-paper py-20">
        <div className="wrap">
          <ul className="grid gap-4 md:grid-cols-2">
            {page.lines.map((l, i) => (
              <li key={l.number} data-reveal data-reveal-delay={String((i % 2) + 1)}>
                <a href={l.href} className={`group flex h-full flex-col rounded-3xl p-8 transition-transform hover:-translate-y-1 ${i === 0 ? 'bg-graphite text-white' : 'border border-rule bg-white'}`}>
                  <span className={`font-display text-[clamp(2.6rem,6vw,4.2rem)] font-extrabold tracking-[-0.04em] ${i === 0 ? 'text-signal' : 'text-radio'}`}>{l.number}</span>
                  <span className="mt-2 text-2xl font-semibold">{l.title}</span>
                  <span className={`mt-3 ${i === 0 ? 'text-white/75' : 'text-steel'}`}>{l.text}</span>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold"><i className="ri-phone-fill" aria-hidden="true" />{l.number}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-signal p-8 md:flex-row md:items-center" data-reveal>
            <div>
              <h2 className="text-3xl">{page.food.heading}</h2>
              <p className="mt-2 text-lg">{page.food.text}</p>
            </div>
            <Link to={page.food.cta.to} className="btn-dark">{page.food.cta.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
          </div>
          <p className="mt-8 font-mono text-sm text-steel">{page.note}</p>
        </div>
      </section>
    </>
  );
}
