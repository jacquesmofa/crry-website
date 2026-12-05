import about from '../content/pages/about.json';
import PageHero from '../components/PageHero';
import Label from '../components/Label';

export default function About() {
  const a = about;
  return (
    <>
      <PageHero {...a.hero} />
      <section className="grid-paper py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] lg:col-span-4" data-reveal>{a.story.heading}</h2>
          <div className="space-y-6 text-lg leading-relaxed text-steel lg:col-span-7 lg:col-start-6" data-reveal data-reveal-delay="1">
            {a.story.paragraphs.map((p, i) => <p key={i} className={i === 0 ? 'text-xl text-graphite' : ''}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="grid-night bg-graphite py-24 text-white">
        <div className="wrap">
          <Label dark>{a.values.heading}</Label>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {a.values.items.map((v, i) => (
              <li key={v.code} data-reveal data-reveal-delay={String((i % 2) + 1)} className="hud rounded-3xl border border-white/10 bg-graphite-2 p-8 text-signal">
                <span className="label text-signal">{v.code}</span>
                <h3 className="mt-4 text-2xl text-white">{v.title}</h3>
                <p className="mt-2 text-white/70">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {a.team.text && (
<section className="bg-white py-20">
        <div className="wrap max-w-3xl text-center" data-reveal>
          <h2 className="text-4xl">{a.team.heading}</h2>
          {a.team.text && <p className="mt-4 text-lg text-steel">{a.team.text}</p>}
        </div>
      </section>
)}
    </>
  );
}
