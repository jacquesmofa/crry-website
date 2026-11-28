import { Link } from 'react-router-dom';
import page from '../content/pages/notfound.json';
import Radar from '../components/Radar';

export default function NotFound() {
  return (
    <section className="grid-night relative flex min-h-[80vh] items-center overflow-hidden bg-graphite pt-[76px] text-white">
      <Radar className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 opacity-40" />
      <div className="wrap relative text-center">
        <p className="label text-signal">404</p>
        <h1 className="mt-4 text-[clamp(2.8rem,8vw,6rem)]">{page.title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-white/70">{page.text}</p>
        <Link to="/" className="btn-signal mt-8">{page.home} <i className="ri-arrow-right-up-line" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
