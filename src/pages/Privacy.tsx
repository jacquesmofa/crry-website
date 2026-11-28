import page from '../content/pages/privacy.json';
import PageHero from '../components/PageHero';

export default function Privacy() {
  return (
    <>
      <PageHero title={page.hero.title} />
      <section className="bg-white py-20">
        <div className="wrap max-w-3xl space-y-10">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-3xl">{s.heading}</h2>
              <p className="mt-3 text-lg text-steel">{s.text}</p>
            </div>
          ))}
          <p className="font-mono text-sm text-steel">{page.updatedLabel} {page.updated}</p>
        </div>
      </section>
    </>
  );
}
