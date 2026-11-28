import { Link } from 'react-router-dom';
import page from '../content/pages/services.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';

export default function Services() {
  return (
    <>
      <PageHero {...page.hero} />
      <nav aria-label="Response streams" className="sticky top-[76px] z-30 border-b border-rule bg-paper/95 backdrop-blur">
        <ul className="wrap flex gap-2 overflow-x-auto py-3">
          {page.items.map((it) => (
            <li key={it.id} className="shrink-0"><a href={`#${it.id}`} className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-2 text-sm font-medium hover:border-radio"><span className="font-mono text-xs text-radio">{it.code}</span>{it.title}</a></li>
          ))}
        </ul>
      </nav>
      {page.items.map((it, i) => (
        <section key={it.id} id={it.id} className={`scroll-mt-36 py-20 md:py-28 ${i % 2 ? 'bg-white' : 'bg-paper'}`}>
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <div className={i % 2 ? 'lg:order-2' : ''} data-reveal>
              <div className="hud p-2 text-radio">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-graphite-3">
                  <Img src={it.image} alt={it.imageAlt} width={1000} ratio={0.75} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
            <div data-reveal data-reveal-delay="1">
              <p className="label text-radio">{it.code}</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)]">{it.title}</h2>
              <p className="mt-4 text-lg text-steel">{it.text}</p>
              <ul className="mt-7 divide-y divide-rule border-y border-rule">
                {it.points.map((p, n) => (
                  <li key={p} className="flex items-center gap-4 py-3.5"><span className="font-mono text-xs text-radio">{String(n + 1).padStart(2, '0')}</span>{p}</li>
                ))}
              </ul>
              {it.link && <Link to={it.link} className="btn-dark mt-8">{it.title} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
