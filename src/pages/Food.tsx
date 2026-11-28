import page from '../content/pages/food.json';
import contactPage from '../content/pages/contact.json';
import PageHero from '../components/PageHero';
import Label from '../components/Label';
import Img from '../components/Img';
import ContactForm from '../components/ContactForm';

export default function Food() {
  const f = page;
  return (
    <>
      <PageHero {...f.hero} />
      <section className="bg-white py-24">
        <div className="wrap">
          <Label>{f.offer.label}</Label>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {f.offer.items.map((o, i) => (
              <li key={o.title} data-reveal data-reveal-delay={String((i % 4) + 1)} className="rounded-3xl border border-rule bg-paper p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signal text-2xl text-graphite"><i className={o.icon} aria-hidden="true" /></span>
                <h3 className="mt-6 text-xl">{o.title}</h3>
                <p className="mt-2 text-steel">{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="request" className="grid-night scroll-mt-20 bg-graphite py-24 text-white">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 className="text-[clamp(2.1rem,4vw,3.2rem)]">{f.request.heading}</h2>
            <p className="mt-4 text-white/75">{f.request.text}</p>
            <ol className="mt-8 space-y-4">
              {f.request.steps.map((s, i) => (
                <li key={s} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-signal font-mono text-xs font-bold text-graphite">{i + 1}</span><span className="pt-1 text-white/85">{s}</span></li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
            <div className="rounded-3xl border border-white/10 bg-graphite-2 p-6 md:p-8">
              <ContactForm dark subject="Food support request" labels={contactPage.form} />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-paper py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal>
            <h2 className="text-[clamp(2.1rem,4vw,3.2rem)]">{f.give.heading}</h2>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {f.give.items.map((g) => <li key={g} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3"><i className="ri-add-circle-fill mt-0.5 text-radio" aria-hidden="true" />{g}</li>)}
            </ul>
            <p className="mt-6 text-steel">{f.give.text}</p>
          </div>
          <div className="grid grid-cols-2 gap-3" data-reveal data-reveal-delay="1">
            {f.photos.map((p, i) => (
              <div key={p.src} className={`overflow-hidden rounded-3xl bg-graphite-3 ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'}`}>
                <Img src={p.src} alt={p.alt} width={800} sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
