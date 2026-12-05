import { Link } from 'react-router-dom';
import home from '../content/pages/home.json';
import gallery from '../content/gallery.json';
import Img from '../components/Img';
import Label from '../components/Label';
import Radar from '../components/Radar';

function Hero() {
  const h = home.hero;
  return (
    <section className="grid-night relative overflow-hidden bg-graphite pt-[76px] text-white">
      <Radar className="absolute -right-48 -top-24 h-[720px] w-[720px] opacity-50" />
      <div className="wrap relative grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <p className="up inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-white/85">
            <span className="pulse inline-block h-2.5 w-2.5 rounded-full bg-signal" aria-hidden="true" />
            {h.status}
          </p>
          <h1 className="up up-2 mt-7 text-[clamp(2.9rem,7.4vw,6.4rem)] font-extrabold tracking-[-0.045em]">
            {h.title.split(', ').map((part, i) => (
              <span key={part} className={`block ${i === 1 ? 'text-signal' : ''}`}>{i === 0 ? `${part},` : part}</span>
            ))}
          </h1>
          <p className="up up-3 mt-7 max-w-xl text-lg text-white/75">{h.text}</p>
          <div className="up up-4 mt-9 flex flex-wrap gap-3">
            <Link to={h.primary.to} className="btn-signal">{h.primary.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
            <Link to={h.secondary.to} className="btn-line text-white">{h.secondary.label}</Link>
          </div>
        </div>
        <div className="up up-3 lg:col-span-5">
          <div className="hud p-2.5 text-signal">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-graphite-3">
              <Img src={h.image} alt={h.imageAlt} priority width={900} ratio={1.25} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-graphite/85 px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white backdrop-blur">
                <span className="flex items-center gap-2"><span className="pulse inline-block h-2 w-2 rounded-full bg-signal" aria-hidden="true" />{home.marquee[0]}</span>
                <span className="hidden text-white/60 sm:inline">{home.marquee.slice(1, 4).join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden bg-signal py-3.5 text-graphite" aria-hidden="true">
        <ul className="marquee-track flex w-max gap-8 whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-tight">
          {[...home.marquee, ...home.marquee, ...home.marquee, ...home.marquee].map((t, i) => (
            <li key={i} className="flex items-center gap-8">{t}<i className="ri-arrow-right-line" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Mission() {
  const m = home.mission;
  return (
    <section className="grid-paper py-24 md:py-32">
      <div className="wrap" data-reveal>
        <Label>{m.label}</Label>
        <p className="mt-8 max-w-5xl font-display text-[clamp(1.7rem,3.6vw,3rem)] font-semibold leading-[1.15] tracking-[-0.03em]">{m.text}</p>
      </div>
    </section>
  );
}

function Streams() {
  const s = home.streams;
  return (
    <section className="bg-white py-24">
      <div className="wrap">
        <div data-reveal>
          <Label>{s.label}</Label>
          <h2 className="mt-5 max-w-3xl text-[clamp(2.2rem,4.6vw,3.8rem)]">{s.heading}</h2>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.items.map((it, i) => (
            <li key={it.code} data-reveal data-reveal-delay={String((i % 2) + 1)}>
              <Link to={it.to} className="hud group flex h-full flex-col rounded-3xl border border-rule bg-paper p-8 text-radio transition-colors hover:bg-graphite md:p-10">
                <div className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-graphite text-2xl text-signal transition-colors group-hover:bg-signal group-hover:text-graphite"><i className={it.icon} aria-hidden="true" /></span>
                  <span className="label text-steel group-hover:text-white/50">{it.code}</span>
                </div>
                <h3 className="mt-8 text-3xl text-graphite group-hover:text-white">{it.title}</h3>
                <p className="mt-3 text-steel group-hover:text-white/70">{it.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-radio group-hover:text-signal">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function How() {
  const h = home.how;
  return (
    <section className="grid-night bg-graphite py-24 text-white">
      <div className="wrap">
        <div data-reveal>
          <Label dark>{h.label}</Label>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">{h.heading}</h2>
        </div>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
          <span aria-hidden="true" className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-signal via-signal/40 to-transparent md:block" />
          {h.steps.map((st, i) => (
            <li key={st.title} data-reveal data-reveal-delay={String(i + 1)} className="relative">
              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-signal font-mono text-sm font-bold text-graphite">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-xl">{st.title}</h3>
              <p className="mt-2 text-white/65">{st.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Food() {
  const f = home.food;
  return (
    <section className="bg-paper py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12">
        <div className="zoom relative overflow-hidden rounded-[2rem] lg:col-span-7" data-reveal>
          <div className="aspect-[16/11] bg-graphite-3">
            <Img src={f.image} alt={f.imageAlt} width={1200} ratio={0.69} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <span className="label absolute left-4 top-4 rounded-full bg-signal px-3 py-1.5 text-graphite">{home.streams.items[0].code}</span>
        </div>
        <div className="lg:col-span-5" data-reveal data-reveal-delay="1">
          <Label>{f.label}</Label>
          <h2 className="mt-5 text-[clamp(2.1rem,4vw,3.4rem)]">{f.heading}</h2>
          <p className="mt-5 text-lg text-steel">{f.text}</p>
          <Link to={f.cta.to} className="btn-dark mt-8">{f.cta.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function Youth() {
  const y = home.youth;
  return (
    <section className="relative overflow-hidden bg-radio py-24 text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <Label dark>{y.label}</Label>
          <h2 className="mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)]">{y.heading}</h2>
          <p className="mt-5 max-w-lg text-lg text-white/85">{y.text}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {y.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3"><i className="ri-check-line text-xl text-signal" aria-hidden="true" />{p}</li>
            ))}
          </ul>
          <Link to={y.cta.to} className="btn-signal mt-8">{y.cta.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
        </div>
        <div className="hud p-2.5 text-signal" data-reveal data-reveal-delay="2">
          <div className="aspect-[5/4] overflow-hidden rounded-[1.75rem]">
            <Img src={y.image} alt={y.imageAlt} width={1000} ratio={0.8} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip() {
  const g = home.gallery;
  const photos = gallery.albums.flatMap((a) => a.photos.map((p) => ({ ...p, album: a.slug })));
  return (
    <section className="bg-white py-24">
      <div className="wrap flex flex-wrap items-end justify-between gap-6" data-reveal>
        <div>
          <Label>{g.label}</Label>
          <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)]">{g.heading}</h2>
        </div>
        <Link to="/gallery" className="btn-dark">{g.link} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
      </div>
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8 [scrollbar-width:thin]">
        {photos.map((p, i) => (
          <li key={p.src + i} className="shrink-0 snap-start">
            <Link to={`/gallery/${p.album}`} className="zoom block h-[300px] overflow-hidden rounded-3xl bg-graphite-3 md:h-[380px]" style={{ width: i % 3 === 0 ? 'min(78vw, 520px)' : 'min(62vw, 300px)' }}>
              <Img src={p.src} alt={p.alt} width={700} sizes="520px" className="h-full w-full object-cover" />
            </Link>
          </li>
        ))}
      </ul>
      {gallery.note && <p className="wrap mt-2 font-mono text-[0.7rem] text-steel">{gallery.note}</p>}
    </section>
  );
}

function Help() {
  const h = home.help;
  return (
    <section className="bg-signal py-16 text-graphite">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center" data-reveal>
        <div className="flex items-start gap-5">
          <i className="ri-alarm-warning-fill text-5xl" aria-hidden="true" />
          <div>
            <h2 className="text-3xl md:text-4xl">{h.heading}</h2>
            <p className="mt-2 max-w-2xl text-lg">{h.text}</p>
          </div>
        </div>
        <Link to={h.cta.to} className="btn-dark shrink-0">{h.cta.label} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <Streams />
      <How />
      <Food />
      <Youth />
      <Strip />
      <Help />
    </>
  );
}
