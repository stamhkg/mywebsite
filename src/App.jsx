import useTheme from './hooks/useTheme.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Story from './components/Story.jsx';
import CTABand from './components/CTABand.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import MapSection from './components/MapSection.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

/**
 * AdvanMind Technology Limited — single-page site.
 * Background palette lives on <body> (see index.html) so the fixed grid
 * layer can sit behind every section without being covered.
 */
export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen">
      {/* Fixed grid + glow layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,37,64,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,37,64,0.055)_1px,transparent_1px)] bg-[length:56px_56px] dark:bg-[linear-gradient(to_right,rgba(127,209,201,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,209,201,0.07)_1px,transparent_1px)]" />
        <div className="absolute inset-0 [-webkit-mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,black_35%,transparent_100%)] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,black_35%,transparent_100%)]" />
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-sm focus:font-medium focus:text-ink-deep focus:shadow-glow"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Stats />
        <Services />
        <Story />
        <CTABand />
        <Testimonials />
        <FAQ />
        <MapSection />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
