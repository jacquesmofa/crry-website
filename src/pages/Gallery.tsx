import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gallery from '../content/gallery.json';
import page from '../content/pages/gallery.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import NotFound from './NotFound';
import { usePageSeo } from '../lib/seo';

function Album({ slug }: { slug: string }) {
  const album = gallery.albums.find((a) => a.slug === slug);
  const [open, setOpen] = useState<number | null>(null);
  usePageSeo(album ? { title: `${album.title} | ${site.short} Gallery`, description: album.description } : undefined);
  if (!album) return <NotFound />;
  return (
    <>
      <PageHero label={page.hero.label} title={album.title} text={album.description} />
      <section className="bg-paper py-16">
        <div className="wrap">
          <Link to="/gallery" className="btn-line text-graphite">← {page.back}</Link>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {album.photos.map((p, i) => (
              <li key={p.src} data-reveal data-reveal-delay={String((i % 3) + 1)} className={i % 5 === 0 ? 'col-span-2 row-span-2' : ''}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`} className="zoom block h-full w-full overflow-hidden rounded-3xl bg-graphite-3">
                  <Img src={p.src} alt={p.alt} width={900} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-square h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          {gallery.note && <p className="mt-6 font-mono text-[0.7rem] text-steel">{gallery.note}</p>}
        </div>
      </section>
      {open !== null && <Lightbox photos={album.photos} index={open} onClose={() => setOpen(null)} className="bg-graphite/95" buttonClass="rounded-full bg-white/10 text-white hover:bg-signal hover:text-graphite" />}
    </>
  );
}

export default function Gallery() {
  const { slug } = useParams();
  if (slug) return <Album slug={slug} />;
  return (
    <>
      <PageHero {...page.hero} />
      <section className="grid-paper py-20">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {gallery.albums.map((a, i) => (
            <Link key={a.slug} to={`/gallery/${a.slug}`} data-reveal data-reveal-delay={String(i + 1)} className="hud group block rounded-3xl bg-white p-3 text-radio">
              <div className="zoom aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-graphite-3">
                <Img src={a.photos[0]?.src} alt={a.photos[0]?.alt || a.title} width={800} ratio={0.75} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover" />
              </div>
              <div className="flex items-end justify-between gap-4 p-4">
                <div>
                  <h2 className="text-2xl text-graphite">{a.title}</h2>
                  <p className="mt-1 text-sm text-steel">{a.description}</p>
                </div>
                <span className="label shrink-0 text-radio">{a.photos.length} {page.photosLabel}</span>
              </div>
            </Link>
          ))}
        </div>
        {gallery.note && <p className="wrap mt-6 font-mono text-[0.7rem] text-steel">{gallery.note}</p>}
      </section>
    </>
  );
}
