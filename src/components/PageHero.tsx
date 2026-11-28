import Img from './Img';
import Label from './Label';
import Radar from './Radar';

/** Inner-page opener: night-shift grid, status label, wide headline, framed photo. */
export default function PageHero({ label, title, text, image, imageAlt }: { label?: string; title: string; text?: string; image?: string; imageAlt?: string }) {
  return (
    <section className="grid-night relative overflow-hidden bg-graphite pt-[76px] text-white">
      <Radar className="absolute -left-40 top-10 h-[520px] w-[520px] opacity-40" />
      <div className={`wrap relative grid items-center gap-12 py-14 md:py-20 ${image ? 'lg:grid-cols-2' : ''}`}>
        <div>
          {label && <Label dark className="up">{label}</Label>}
          <h1 className="up up-2 mt-5 text-[clamp(2.5rem,6vw,4.8rem)]">{title}</h1>
          {text && <p className="up up-3 mt-6 max-w-xl text-lg text-white/75">{text}</p>}
        </div>
        {image && (
          <div className="up up-4 hud p-2 text-signal">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-graphite-3">
              <Img src={image} alt={imageAlt || ''} priority width={900} ratio={0.75} sizes="(min-width: 1024px) 45vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
