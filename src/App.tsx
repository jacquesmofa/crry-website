import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { useReveal } from './lib/reveal';
import { usePageSeo } from './lib/seo';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Food = lazy(() => import('./pages/Food'));
const Join = lazy(() => import('./pages/Join'));
const Help = lazy(() => import('./pages/Help'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Shell() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  usePageSeo();
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:font-semibold">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="min-h-[70vh] bg-graphite" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/what-we-do" element={<Services />} />
            <Route path="/food-response" element={<Food />} />
            <Route path="/join" element={<Join />} />
            <Route path="/get-help" element={<Help />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:slug" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <Shell />
    </BrowserRouter>
  );
}
