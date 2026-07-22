import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, MapPin, Clock } from 'lucide-react';

// Dell-1996 catalog header: solid black utility banner on top, white bar with a
// hard 4px black bottom edge, zero rounding, yellow "sticker" burst, red CTA block.
// Sticky so it stays visible on scroll. No glass, no blur — raw industrial.

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // "Start Free Trial" (nav_links route: #free-trial) is an in-page jump —
  // smooth-scroll to the FreeTrialFormSection on the Home page.
  const goToTrial = () => {
    setOpen(false);
    const el = document.getElementById('free-trial');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isHome = location.pathname === '/';

  const catalogLink = (active) =>
    [
      "font-['Times_New_Roman'] text-[15px] font-bold underline underline-offset-4 decoration-2 px-2 py-1 transition-colors duration-150",
      active
        ? 'text-black bg-[#fcc20f] decoration-black'
        : 'text-[#0000ee] decoration-[#0000ee] hover:bg-[#fcc20f] hover:text-black hover:decoration-black',
    ].join(' ');

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 z-50"
    >
      {/* dell-1996 top-banner: solid frame-ink strip */}
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5">
          <p className="flex items-center gap-1.5 font-['Times_New_Roman'] text-[11px] font-bold uppercase tracking-[0.12em]">
            <MapPin className="h-3.5 w-3.5 text-[#fcc20f]" strokeWidth={2.5} />
            Florida&rsquo;s Top-Rated CrossFit Box
          </p>
          <p className="hidden items-center gap-1.5 font-['Times_New_Roman'] text-[11px] font-bold uppercase tracking-[0.12em] sm:flex">
            <Clock className="h-3.5 w-3.5 text-[#e91d2a]" strokeWidth={2.5} />
            24/7 Member Access
          </p>
        </div>
      </div>

      {/* main bar — white canvas, hard black bottom edge */}
      <div
        className={`border-b-4 border-black bg-white transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_6px_0_rgba(0,0,0,0.15)]' : ''
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          {/* brand */}
          <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center border-2 border-black bg-black font-['Times_New_Roman'] text-lg font-black leading-none text-[#fcc20f] shadow-[3px_3px_0_#e91d2a] transition-transform duration-150 group-hover:-translate-y-0.5">
              IB
            </span>
            <span className="leading-none">
              <span className="block font-['Times_New_Roman'] text-xl font-black uppercase tracking-tight text-black">
                IronBox
              </span>
              <span className="mt-0.5 block font-['Times_New_Roman'] text-[10px] font-bold uppercase tracking-[0.22em] text-[#e91d2a]">
                CrossFit — Florida
              </span>
            </span>
          </Link>

          {/* desktop nav — spec.nav_links, in order */}
          <nav className="hidden items-center gap-5 md:flex">
            <Link to="/" className={catalogLink(isHome)}>
              Home
            </Link>
            <span className="relative inline-block">
              <motion.button
                type="button"
                onClick={goToTrial}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                className="border-2 border-black bg-[#e91d2a] px-5 py-2.5 font-['Times_New_Roman'] text-sm font-bold uppercase tracking-[0.08em] text-white shadow-[4px_4px_0_#000] transition-all duration-150 hover:bg-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#000]"
              >
                Start Free Trial
              </motion.button>
              {/* hand-cut yellow sticker burst */}
              <span className="pointer-events-none absolute -top-3 -right-3 rotate-12 border border-black bg-[#fcc20f] px-1.5 py-0.5 font-['Times_New_Roman'] text-[9px] font-bold uppercase tracking-wide text-black shadow-[2px_2px_0_#000]">
                Free Week!
              </span>
            </span>
          </nav>

          {/* mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="border-2 border-black bg-white p-2 text-black shadow-[3px_3px_0_#000] transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#000] md:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={2.5} /> : <Menu className="h-5 w-5" strokeWidth={2.5} />}
          </button>
        </div>

        {/* mobile drawer — same nav_links + CTA, no divergence */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden border-t-2 border-black bg-white md:hidden"
            >
              <div className="flex flex-col gap-3 px-4 py-4">
                <Link to="/" onClick={() => setOpen(false)} className={catalogLink(isHome) + ' w-fit'}>
                  Home
                </Link>
                <button
                  type="button"
                  onClick={goToTrial}
                  className="w-full border-2 border-black bg-[#e91d2a] px-5 py-3 font-['Times_New_Roman'] text-sm font-bold uppercase tracking-[0.08em] text-white shadow-[4px_4px_0_#000] transition-all duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#000]"
                >
                  Start Free Trial
                </button>
                <p className="font-['Times_New_Roman'] text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">
                  First week on us — walk-ins welcome
                </p>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
