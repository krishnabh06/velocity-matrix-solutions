import { motion, useReducedMotion } from 'framer-motion';

// ─── Font stacks (dell-1996 system fonts — no webfonts, per spec notes) ───
const TIMES = "'Times New Roman', Times, serif";
const HELV = 'Helvetica, Arial, sans-serif';

// ─── Static schedule data (no backend deployed; /api/class-schedule unavailable) ───
const weekday = (last) => [
  { t: '5:30 AM', n: 'CrossFit WOD' },
  { t: '6:30 AM', n: 'CrossFit WOD' },
  { t: '9:00 AM', n: 'CrossFit WOD' },
  { t: '12:00 PM', n: 'Lunch Express' },
  { t: '4:30 PM', n: 'CrossFit WOD' },
  { t: '5:30 PM', n: 'CrossFit WOD' },
  last,
];

const DAYS = [
  { day: 'MON', tint: '#b3bd95', classes: weekday({ t: '6:30 PM', n: 'CrossFit WOD' }) },
  { day: 'TUE', tint: '#d77a7a', classes: weekday({ t: '6:30 PM', n: 'Barbell Club' }) },
  { day: 'WED', tint: '#e6915d', classes: weekday({ t: '6:30 PM', n: 'CrossFit WOD' }) },
  { day: 'THU', tint: '#c0d4a7', classes: weekday({ t: '6:30 PM', n: 'Barbell Club' }) },
  { day: 'FRI', tint: '#9ab6c8', classes: weekday({ t: '6:30 PM', n: 'CrossFit WOD' }) },
  {
    day: 'SAT',
    tint: '#a5b8c0',
    classes: [
      { t: '8:00 AM', n: 'CrossFit WOD' },
      { t: '9:30 AM', n: 'Community WOD — FREE' },
      { t: '11:00 AM', n: 'Open Gym' },
    ],
  },
  {
    day: 'SUN',
    tint: '#8c9ae0',
    classes: [
      { t: '9:00 AM', n: 'Mobility + Recovery' },
      { t: '10:00 AM', n: 'Open Gym (til noon)' },
    ],
  },
];

const PLANS = [
  { name: 'DROP-IN', price: '$25', per: 'per class', tint: '#d77a7a', note: 'Visiting Florida? Come lift with us.' },
  { name: '10-CLASS PASS', price: '$199', per: 'good for 6 months', tint: '#9ab6c8', note: 'Shareable. Zero commitment.' },
  { name: 'UNLIMITED MONTHLY', price: '$149', per: 'per month', tint: '#c0d4a7', note: 'Every class + 24/7 open gym.', best: true },
  { name: 'FOUNDATIONS', price: '$99', per: 'one-time', tint: '#e6915d', note: '3-session on-ramp for new athletes.' },
];

export default function ClassScheduleSection() {
  const reduce = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  };
  const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
  const bounce = reduce ? undefined : { scale: 1.06, y: -2 };

  return (
    <section id="schedule" className="bg-white text-black">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="mx-auto max-w-6xl px-4 py-12"
      >
        {/* ─── Tinted section eyebrow (olive) with NEW! sticker ─── */}
        <motion.div
          variants={fadeUp}
          className="relative mb-10 border-4 border-black bg-[#8e8a25] px-5 py-6"
          style={{ boxShadow: '8px 8px 0 #000' }}
        >
          <motion.span
            variants={fadeUp}
            className="absolute -top-4 right-6 rotate-[5deg] border-2 border-black bg-[#fcc20f] px-2 py-1 text-xs font-bold"
            style={{ fontFamily: HELV, boxShadow: '3px 3px 0 #000' }}
          >
            NEW! 6:30PM BARBELL CLUB
          </motion.span>
          <p
            className="text-xs font-bold uppercase"
            style={{ fontFamily: HELV }}
          >
            Florida — coached hours below · open gym 24/7
          </p>
          <h2
            className="mt-1 text-3xl font-extrabold leading-none md:text-4xl"
            style={{ fontFamily: TIMES }}
          >
            CLASS SCHEDULE &amp; RATES
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-snug" style={{ fontFamily: TIMES }}>
            Every class is coach-led and scaled to your level. Prices posted plainly —
            no sales tour, no pressure, no fine print.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
          {/* ─── Weekly schedule table ─── */}
          <motion.div variants={fadeUp}>
            <div
              className="border-4 border-black bg-black px-3 py-2 text-sm font-bold text-white"
              style={{ fontFamily: HELV }}
            >
              WEEKLY SCHEDULE — MON THROUGH SUN
            </div>
            <motion.div variants={stagger} className="border-x-4 border-b-4 border-black">
              {(DAYS ?? []).map((d) => (
                <motion.div
                  key={d.day}
                  variants={fadeUp}
                  className="grid grid-cols-[72px_1fr] border-b-2 border-black last:border-b-0 sm:grid-cols-[96px_1fr]"
                >
                  <div
                    className="flex items-center justify-center border-r-2 border-black px-2 py-3"
                    style={{ backgroundColor: d.tint }}
                  >
                    <span className="text-xs font-bold sm:text-sm" style={{ fontFamily: HELV }}>
                      {d.day}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 bg-white px-3 py-3">
                    {(d.classes ?? []).map((c) => (
                      <motion.span
                        key={`${d.day}-${c.t}-${c.n}`}
                        whileHover={bounce}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                        className="inline-flex cursor-default flex-col border-2 border-black bg-white px-2 py-1 leading-tight transition-colors duration-100 hover:bg-[#fcc20f]"
                      >
                        <span className="text-[11px] font-bold" style={{ fontFamily: HELV }}>
                          {c.t}
                        </span>
                        <span className="text-[11px]" style={{ fontFamily: TIMES }}>
                          {c.n}
                        </span>
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <p className="mt-3 text-[11px] leading-snug" style={{ fontFamily: TIMES }}>
              WOD = Workout of the Day. Open Gym is included with every membership. The
              Saturday 9:30 AM Community WOD is free — bring a friend.
            </p>
          </motion.div>

          {/* ─── Pricing rail — instantly visible ─── */}
          <motion.aside variants={fadeUp} className="relative">
            <div
              className="absolute -top-7 right-2 z-10 flex h-16 w-16 rotate-6 items-center justify-center rounded-full border-2 border-black bg-[#e91d2a] text-center text-[10px] font-bold leading-tight text-white"
              style={{ fontFamily: HELV, boxShadow: '3px 3px 0 #000' }}
            >
              24/7 ACCESS INCLUDED
            </div>

            <div
              className="border-4 border-black bg-white"
              style={{ boxShadow: '8px 8px 0 #000' }}
            >
              <div
                className="border-b-2 border-black px-3 py-2 text-sm font-bold"
                style={{ fontFamily: HELV }}
              >
                RATES — POSTED PLAINLY
              </div>

              {(PLANS ?? []).map((p) => (
                <motion.div
                  key={p.name}
                  whileHover={reduce ? undefined : { y: -3 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="relative border-b-2 border-black px-4 py-3"
                  style={{ backgroundColor: p.tint }}
                >
                  {p.best && (
                    <span
                      className="absolute right-2 top-2 rotate-[6deg] border-2 border-black bg-[#fcc20f] px-1.5 py-0.5 text-[10px] font-bold"
                      style={{ fontFamily: HELV, boxShadow: '2px 2px 0 #000' }}
                    >
                      BEST VALUE
                    </span>
                  )}
                  <div className="flex items-baseline justify-between gap-3 pr-2">
                    <h3 className="text-sm font-bold" style={{ fontFamily: HELV }}>
                      {p.name}
                    </h3>
                    <span
                      className="whitespace-nowrap text-2xl font-extrabold leading-none"
                      style={{ fontFamily: TIMES }}
                    >
                      {p.price}
                    </span>
                  </div>
                  <p className="text-[11px] italic" style={{ fontFamily: TIMES }}>
                    {p.per}
                  </p>
                  <p className="mt-1 text-sm leading-snug" style={{ fontFamily: TIMES }}>
                    {p.note}
                  </p>
                </motion.div>
              ))}

              {/* Red CTA block */}
              <div className="bg-[#e91d2a] px-4 py-4 text-white">
                <h3 className="text-base font-bold" style={{ fontFamily: HELV }}>
                  START YOUR FREE WEEK
                </h3>
                <p className="my-2 text-sm leading-snug" style={{ fontFamily: TIMES }}>
                  Seven days. Every class on this schedule. No card, no contract, no
                  sales pitch.
                </p>
                <motion.a
                  href="#free-trial"
                  whileHover={reduce ? undefined : { y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block border-2 border-black bg-black px-4 py-2 text-xs font-bold text-white transition-colors duration-100 hover:bg-[#fcc20f] hover:text-black"
                  style={{ fontFamily: HELV, boxShadow: '3px 3px 0 rgba(0,0,0,0.55)' }}
                >
                  CLAIM FREE WEEK →
                </motion.a>
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-snug" style={{ fontFamily: TIMES }}>
              Rates include 24/7 open-gym access. Family, student &amp; first-responder
              discounts at the front desk. Cancel anytime — we mean it.
            </p>
          </motion.aside>
        </div>
      </motion.div>
    </section>
  );
}
