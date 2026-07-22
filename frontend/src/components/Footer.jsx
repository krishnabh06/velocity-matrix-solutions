import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Car, Clock, Dumbbell, MapPin } from 'lucide-react';
import concreteTexture from '../assets/concrete_industrial_texture.jpg';

// dell-1996 stacks: Times for headings/body/links, Arial Black + Helvetica for stickers/labels/buttons
const TIMES = "'Times New Roman', Times, serif";
const STICKER = "'Arial Black', Helvetica, Arial, sans-serif";
const UI = "Helvetica, Arial, sans-serif";
const YELLOW = '#fcc20f';
const RED = '#e91d2a';

const FOOTER_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'Start Free Trial', route: '#free-trial' },
];

const TICKER_ITEMS = [
  '24/7 MEMBER ACCESS',
  'FREE ON-SITE PARKING',
  'FLORIDA, USA',
  'START YOUR FREE WEEK',
  "FLORIDA'S TOP-RATED CROSSFIT BOX",
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function FooterNavLink({ label, route }) {
  const cls =
    'group inline-flex items-center gap-2 text-[#e5e5e5] hover:text-[#fcc20f] transition-colors duration-200';
  const style = { fontFamily: TIMES, fontSize: 15 };
  const inner = (
    <>
      <span
        className="h-2 w-2 shrink-0 bg-[#fcc20f] transition-colors duration-200 group-hover:bg-[#e91d2a]"
        aria-hidden="true"
      />
      <span className="underline decoration-[#3f3f3f] underline-offset-4 transition-colors duration-200 group-hover:decoration-[#fcc20f]">
        {label}
      </span>
    </>
  );
  if (route.startsWith('#')) {
    return (
      <a
        href={route}
        onClick={(e) => {
          e.preventDefault();
          scrollToId(route.slice(1));
        }}
        className={cls}
        style={style}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link
      to={route}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={cls}
      style={style}
    >
      {inner}
    </Link>
  );
}

function InfoCard({ title, icon: Icon, delay = 0, className = '', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3 }}
      className={`border-2 border-black ${className}`}
      style={{ boxShadow: '5px 5px 0 rgba(0,0,0,0.9)' }}
    >
      <div className="flex items-center gap-2 border-b-2 border-black bg-[#fcc20f] px-3 py-2 text-black">
        {Icon ? <Icon className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" /> : null}
        <span
          className="font-bold uppercase"
          style={{ fontFamily: STICKER, fontSize: 12, letterSpacing: '0.06em' }}
        >
          {title}
        </span>
      </div>
      <div className="bg-[#161616] px-4 py-4">{children}</div>
    </motion.div>
  );
}

function BlueprintMap() {
  const vLines = [];
  for (let x = 0; x <= 400; x += 40) vLines.push(x);
  const hLines = [];
  for (let y = 0; y <= 220; y += 44) hLines.push(y);
  return (
    <svg
      viewBox="0 0 400 220"
      className="block h-44 w-full"
      role="img"
      aria-label="Stylized industrial map of the gym location in Florida"
    >
      <rect x="0" y="0" width="400" height="220" fill="#101010" />
      {vLines.map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="220" stroke="#222" strokeWidth="1" />
      ))}
      {hLines.map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} stroke="#222" strokeWidth="1" />
      ))}
      <path d="M-5 150 L405 110" stroke="#3a3a3a" strokeWidth="14" fill="none" />
      <path d="M120 -5 L170 225" stroke="#333" strokeWidth="10" fill="none" />
      <path d="M-5 150 L405 110" stroke="#4a4a4a" strokeWidth="1.5" strokeDasharray="10 8" fill="none" />
      <path d="M20 190 L150 150 L255 125" stroke={YELLOW} strokeWidth="3" strokeDasharray="8 6" fill="none" />
      <motion.circle
        cx="255"
        cy="122"
        r="10"
        fill="none"
        stroke={YELLOW}
        strokeWidth="2"
        animate={{ r: [10, 22], opacity: [0.8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
      />
      <circle cx="255" cy="122" r="9" fill={YELLOW} stroke="#000" strokeWidth="3" />
      <circle cx="255" cy="122" r="3" fill="#000" />
      <rect x="272" y="104" width="76" height="20" fill={YELLOW} stroke="#000" strokeWidth="2" />
      <text x="278" y="118" fill="#000" fontSize="11" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">
        THE BOX
      </text>
      <text x="12" y="20" fill="#555" fontSize="10" fontFamily="Helvetica, Arial, sans-serif" letterSpacing="2">
        SECTOR FL · GRID 27.66N / 81.51W
      </text>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const reduceMotion = useReducedMotion();

  return (
    <motion.footer
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full overflow-hidden border-t-8 border-black bg-[#0d0d0d] text-white"
    >
      <style>{`
        @keyframes footerTickerScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .footer-ticker-track { animation: footerTickerScroll 26s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .footer-ticker-track { animation: none; } }
      `}</style>

      {/* concrete texture overlay */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src={concreteTexture} alt="" className="h-full w-full object-cover opacity-[0.12] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
      </div>

      {/* safety-yellow ticker strip */}
      <div className="relative z-10 overflow-hidden border-b-4 border-black bg-[#fcc20f]">
        <div className="footer-ticker-track flex w-max whitespace-nowrap py-2">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {TICKER_ITEMS.map((item, i) => (
                <span key={`${copy}-${i}`} className="flex items-center text-black">
                  <span
                    className="px-4 font-bold uppercase"
                    style={{ fontFamily: STICKER, fontSize: 12, letterSpacing: '0.08em' }}
                  >
                    {item}
                  </span>
                  <Dumbbell className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-14">
        {/* big CTA row */}
        <div className="grid grid-cols-1 items-center gap-8 border-b-2 border-[#2a2a2a] pb-10 md:grid-cols-2">
          <div>
            <span
              className="inline-block border-2 border-black bg-[#fcc20f] px-2 py-1 font-bold uppercase text-black"
              style={{
                fontFamily: STICKER,
                fontSize: 11,
                letterSpacing: '0.08em',
                boxShadow: '3px 3px 0 #000',
                transform: 'rotate(-1.5deg)',
              }}
            >
              Florida's Top-Rated CrossFit Box
            </span>
            <h2
              className="mt-4 text-4xl font-extrabold leading-none text-white md:text-5xl"
              style={{ fontFamily: TIMES, fontWeight: 800 }}
            >
              READY TO TRAIN?
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-[#c9c9c9]" style={{ fontFamily: TIMES, fontSize: 16 }}>
              Your first week is on us — show up, lift heavy, and meet the crew. No experience required.
            </p>
          </div>
          <div className="flex items-center gap-6 md:justify-end">
            <motion.a
              href="#free-trial"
              onClick={(e) => {
                e.preventDefault();
                scrollToId('free-trial');
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="inline-flex items-center gap-3 border-4 border-black bg-[#fcc20f] px-8 py-4 uppercase text-black transition-colors duration-200 hover:bg-[#e91d2a] hover:text-white"
              style={{ fontFamily: UI, fontWeight: 700, fontSize: 14, letterSpacing: '0.08em', boxShadow: '7px 7px 0 #000' }}
            >
              Start Your Free Week
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </motion.a>
            <div
              className="hidden h-20 w-20 shrink-0 rotate-[-10deg] items-center justify-center rounded-full border-4 border-black md:flex"
              style={{ background: RED, boxShadow: '4px 4px 0 rgba(0,0,0,0.9)' }}
              aria-hidden="true"
            >
              <span className="text-center font-bold uppercase leading-tight text-white" style={{ fontFamily: STICKER, fontSize: 11 }}>
                24/7<br />Access
              </span>
            </div>
          </div>
        </div>

        {/* info grid — asymmetric: map left, stacked cards right */}
        <div className="grid grid-cols-1 gap-6 pt-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -3 }}
            className="border-2 border-black lg:col-span-6"
            style={{ boxShadow: '5px 5px 0 rgba(0,0,0,0.9)' }}
          >
            <div className="flex items-center gap-2 border-b-2 border-black bg-[#fcc20f] px-3 py-2 text-black">
              <MapPin className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              <span className="font-bold uppercase" style={{ fontFamily: STICKER, fontSize: 12, letterSpacing: '0.06em' }}>
                Find the Box
              </span>
            </div>
            <BlueprintMap />
            <div className="flex items-center justify-between gap-3 border-t-2 border-black bg-[#161616] px-4 py-3">
              <p className="text-[#a3a3a3]" style={{ fontFamily: TIMES, fontSize: 13 }}>
                Florida, USA — home turf.
              </p>
              <a
                href="https://www.google.com/maps/search/CrossFit+gym+Florida"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 uppercase text-[#fcc20f] transition-colors duration-200 hover:text-white"
                style={{ fontFamily: UI, fontSize: 11, fontWeight: 700, letterSpacing: '0.08em' }}
              >
                Directions
                <ArrowRight className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <InfoCard title="24/7 Access" icon={Clock} delay={0.1}>
              <p className="leading-relaxed text-[#d4d4d4]" style={{ fontFamily: TIMES, fontSize: 15 }}>
                Members train on their own schedule — round-the-clock key-fob entry, 365 days a year. The iron
                never sleeps.
              </p>
            </InfoCard>
            <InfoCard title="Parking" icon={Car} delay={0.18}>
              <p className="leading-relaxed text-[#d4d4d4]" style={{ fontFamily: TIMES, fontSize: 15 }}>
                Free on-site parking for members and drop-in athletes. Pull in, chalk up, get to work.
              </p>
            </InfoCard>
            <InfoCard title="Navigate" icon={ArrowRight} delay={0.26} className="sm:col-span-2">
              <ul className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                {FOOTER_LINKS.map((l) => (
                  <li key={l.label}>
                    <FooterNavLink label={l.label} route={l.route} />
                  </li>
                ))}
              </ul>
            </InfoCard>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="relative z-10 border-t-2 border-[#2a2a2a] bg-black/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5 text-[#fcc20f]" strokeWidth={2.5} aria-hidden="true" />
            <span className="font-bold uppercase text-white" style={{ fontFamily: STICKER, fontSize: 14, letterSpacing: '0.05em' }}>
              The Box
            </span>
            <span className="text-[#a3a3a3]" style={{ fontFamily: TIMES, fontSize: 13 }}>
              · CrossFit — Florida
            </span>
          </div>
          <p className="text-[#a3a3a3]" style={{ fontFamily: TIMES, fontSize: 14 }}>
            © {year} The Box CrossFit, Florida. All rights reserved.
          </p>
          <p className="uppercase text-[#737373]" style={{ fontFamily: STICKER, fontSize: 10, letterSpacing: '0.15em' }}>
            Chalk up · Lift heavy
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
