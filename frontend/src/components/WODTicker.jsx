import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock3, Flame, Timer, Zap } from 'lucide-react';
import concreteTexture from '../assets/concrete_industrial_texture.jpg';

const TIMES = '"Times New Roman", Times, serif';
const HELV = 'Helvetica, Arial, sans-serif';
const YELLOW = '#fcc20f';
const RED = '#e91d2a';
const BLUE = '#0000ee';

const WOD_WEEK = [
  {
    short: 'MON', day: 'Monday', name: 'HEAVY GRACE', type: 'FOR TIME', timeCap: '12-MIN CAP', level: 'RX',
    movements: [{ reps: '30', move: 'Clean & Jerks', load: '135 / 95 lb' }],
    note: 'A sprint with a barbell. Touch-and-go is a trap — fast singles win this one.',
    scaling: '95 / 65 lb barbell, or dumbbell clean & jerks.',
  },
  {
    short: 'TUE', day: 'Tuesday', name: 'FLORIDA HEAT', type: 'AMRAP 20', timeCap: '20-MIN', level: 'RX',
    movements: [
      { reps: '400 m', move: 'Run', load: '' },
      { reps: '15', move: 'Wall Balls', load: '20 / 14 lb' },
      { reps: '12', move: 'Pull-Ups', load: '' },
      { reps: '9', move: 'Box Jumps', load: '24 / 20 in' },
    ],
    note: 'Humidity is the fifth movement. Pace the first ten minutes, then lean on it.',
    scaling: '200 m run, 14 / 10 lb ball, ring rows, step-ups.',
  },
  {
    short: 'WED', day: 'Wednesday', name: 'IRON LADDER', type: '21-15-9', timeCap: '15-MIN CAP', level: 'RX+',
    movements: [
      { reps: '21-15-9', move: 'Deadlifts', load: '225 / 155 lb' },
      { reps: '21-15-9', move: 'Burpees Over Bar', load: '' },
    ],
    note: 'Brace hard on the bar — the burpees are where rounds are won.',
    scaling: '185 / 125 lb, burpee step-overs.',
  },
  {
    short: 'THU', day: 'Thursday', name: 'ENGINE ROOM', type: 'EMOM 18', timeCap: '18-MIN', level: 'RX',
    movements: [
      { reps: 'MIN 1', move: 'Row', load: '12 / 10 cal' },
      { reps: 'MIN 2', move: 'Toes-to-Bar', load: '10 reps' },
      { reps: 'MIN 3', move: 'Double-Unders', load: '40 reps' },
    ],
    note: 'Finish each station inside 45 seconds or trim the reps early.',
    scaling: 'Hanging knee raises, 60 single-unders, 10 / 8 cal row.',
  },
  {
    short: 'FRI', day: 'Friday', name: 'GATOR BAIT', type: '5 ROUNDS', timeCap: '22-MIN CAP', level: 'RX+',
    movements: [
      { reps: '15', move: 'Thrusters', load: '95 / 65 lb' },
      { reps: '200 m', move: 'Farmer Carry', load: '53 / 35 lb KBs' },
    ],
    note: 'Grip is the limiter. Break the thrusters before your forearms do it for you.',
    scaling: '65 / 45 lb thrusters, 35 / 26 lb carries, 4 rounds.',
  },
  {
    short: 'SAT', day: 'Saturday', name: 'SUNSHINE SQUAD', type: 'PARTNER AMRAP 28', timeCap: '28-MIN', level: 'ALL LEVELS',
    movements: [
      { reps: '30', move: 'Synchro Air Squats', load: '' },
      { reps: '20', move: 'Kettlebell Swings', load: '70 / 53 lb' },
      { reps: '10', move: 'Synchro Burpees', load: '' },
      { reps: '300 m', move: 'Partner Run', load: 'together' },
    ],
    note: 'Bring a friend — walk-ins welcome. Split the work any way you like.',
    scaling: '53 / 35 lb swings, squat to a target, 200 m run.',
  },
  {
    short: 'SUN', day: 'Sunday', name: 'SUNDAY SWEAT', type: 'ACTIVE RECOVERY', timeCap: '30-MIN', level: 'ALL LEVELS',
    movements: [
      { reps: '10 MIN', move: 'Easy Bike or Row', load: 'conversational' },
      { reps: '10 MIN', move: 'Coach-Led Mobility', load: 'hips + shoulders' },
      { reps: '10 MIN', move: 'Long Walk or Jog', load: 'zone 2' },
    ],
    note: 'Open gym all day — come move, flush the week out, and reset.',
    scaling: 'Everything is scaled by design today. Just show up.',
  },
];

const pad = (n) => String(n).padStart(2, '0');

const BURST =
  'polygon(50% 0%, 61% 12%, 75% 5%, 80% 20%, 95% 20%, 91% 36%, 100% 50%, 91% 64%, 95% 80%, 80% 80%, 75% 95%, 61% 88%, 50% 100%, 39% 88%, 25% 95%, 20% 80%, 5% 80%, 9% 64%, 0% 50%, 9% 36%, 5% 20%, 20% 20%, 25% 5%, 39% 12%)';

export default function WODTicker() {
  const [now, setNow] = useState(() => new Date());
  const [picked, setPicked] = useState(null);
  const [flash, setFlash] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setFlash((f) => f + 1), 2800);
    return () => clearInterval(id);
  }, []);

  const todayIdx = (now.getDay() + 6) % 7;
  const activeIdx = picked ?? todayIdx;
  const todayWod = WOD_WEEK[todayIdx] ?? WOD_WEEK[0];
  const wod = WOD_WEEK[activeIdx] ?? todayWod;
  const moves = wod?.movements ?? [];
  const hotRow = moves.length > 0 ? flash % moves.length : -1;

  const countdown = useMemo(() => {
    const next = new Date(now);
    next.setHours(24, 0, 0, 0);
    const diff = Math.max(0, next.getTime() - now.getTime());
    return `${pad(Math.floor(diff / 3600000))}:${pad(Math.floor((diff % 3600000) / 60000))}:${pad(Math.floor((diff % 60000) / 1000))}`;
  }, [now]);

  const clock = `${pad(((now.getHours() + 11) % 12) + 1)}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
  const dateLine = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const tickerItems = useMemo(() => {
    const list = (todayWod?.movements ?? []).map((m) => `${m.reps} ${m.move}${m.load ? ` · ${m.load}` : ''}`);
    return [
      `TODAY'S WOD — ${todayWod?.name ?? ''}`,
      `${todayWod?.type ?? ''} · ${todayWod?.timeCap ?? ''}`,
      ...list,
      'NEW WOD POSTED EVERY NIGHT AT MIDNIGHT',
      'FIRST WEEK FREE — DROP-INS WELCOME',
    ];
  }, [todayWod]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className="relative bg-white"
    >
      <style>{`
        @keyframes wod-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .wod-marquee-track { animation: wod-marquee 30s linear infinite; }
        @keyframes wod-blink { 0%, 60% { opacity: 1; } 61%, 100% { opacity: 0.2; } }
        .wod-live-dot { animation: wod-blink 1.2s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .wod-marquee-track, .wod-live-dot { animation: none; } }
      `}</style>

      {/* ── LIVE ticker band ─────────────────────────────── */}
      <div className="flex items-stretch border-y-4 border-black bg-black">
        <div className="flex shrink-0 items-center gap-2 border-r-4 border-black px-3 py-2 sm:px-4">
          <span className="wod-live-dot inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: RED }} />
          <span style={{ fontFamily: HELV }} className="text-[11px] font-bold uppercase tracking-widest text-white">Live</span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="wod-marquee-track flex w-max items-center py-2">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
                {tickerItems.map((item, i) => (
                  <span key={`${copy}-${i}`} className="flex items-center">
                    <span style={{ fontFamily: HELV, color: YELLOW }} className="whitespace-nowrap px-4 text-xs font-bold uppercase tracking-widest">
                      {item}
                    </span>
                    <span className="inline-block h-2 w-2 shrink-0" style={{ backgroundColor: RED }} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── split body: headline/controls | scorecard ────── */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <div>
          <div className="mb-5 inline-block border-2 border-black bg-[#8e8a25] px-4 py-2" style={{ boxShadow: '5px 5px 0 #000' }}>
            <span style={{ fontFamily: TIMES }} className="flex items-center gap-2 text-xl font-bold uppercase tracking-wide text-black">
              <Flame size={18} strokeWidth={2.5} /> Workout of the Day
            </span>
          </div>

          <h2 style={{ fontFamily: TIMES }} className="text-4xl font-bold leading-none text-black sm:text-5xl">
            {wod?.name ?? 'WORKOUT OF THE DAY'}
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span style={{ fontFamily: HELV }} className="border-2 border-black bg-black px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              {wod?.type ?? ''}
            </span>
            <span style={{ fontFamily: HELV }} className="flex items-center gap-1 border-2 border-black bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
              <Timer size={11} strokeWidth={2.5} /> {wod?.timeCap ?? ''}
            </span>
            <span style={{ fontFamily: HELV, backgroundColor: RED }} className="border-2 border-black px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              {wod?.level ?? ''}
            </span>
          </div>

          <p style={{ fontFamily: TIMES }} className="mt-4 text-sm font-bold uppercase tracking-wide text-black">
            {dateLine} — posted nightly at midnight
          </p>

          {/* countdown — gritty concrete panel */}
          <div
            className="mt-4 border-2 border-black"
            style={{
              boxShadow: '6px 6px 0 #000',
              backgroundImage: `linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url(${concreteTexture})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="flex items-center justify-between px-4 pt-3">
              <span style={{ fontFamily: HELV }} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/70">
                <Clock3 size={12} /> Box time — Florida
              </span>
              <span style={{ fontFamily: HELV, color: YELLOW }} className="text-[10px] font-bold tracking-widest">{clock}</span>
            </div>
            <div className="px-4 pb-4 pt-1 text-center">
              <div style={{ fontFamily: HELV, color: YELLOW, textShadow: '3px 3px 0 #000' }} className="text-5xl font-black tracking-widest">
                {countdown}
              </div>
              <div style={{ fontFamily: HELV }} className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white">
                until the next WOD drops
              </div>
            </div>
          </div>

          {/* week selector */}
          <p style={{ fontFamily: HELV }} className="mt-6 text-[10px] font-bold uppercase tracking-widest text-black">
            This week's programming — pick a day:
          </p>
          <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2">
            {WOD_WEEK.map((d, i) => {
              const isActive = i === activeIdx;
              const isToday = i === todayIdx;
              return (
                <motion.button
                  key={d.short}
                  type="button"
                  onClick={() => setPicked(i)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  style={{ fontFamily: HELV, boxShadow: isActive ? '3px 3px 0 #000' : 'none', color: isActive ? YELLOW : '#000' }}
                  className={`relative border-2 border-black px-1 py-2 text-[11px] font-bold uppercase ${isActive ? 'bg-black' : 'bg-white'}`}
                >
                  {d.short}
                  {isToday && (
                    <span style={{ fontFamily: HELV, backgroundColor: RED }} className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-1 text-[8px] font-bold uppercase text-white">
                      Today
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
          {picked !== null && picked !== todayIdx && (
            <button type="button" onClick={() => setPicked(null)} style={{ fontFamily: TIMES, color: BLUE }} className="mt-2 text-sm italic underline">
              ← back to today's WOD
            </button>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <motion.a
              href="#free-trial"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              style={{ fontFamily: HELV, boxShadow: `5px 5px 0 ${RED}` }}
              className="inline-block border-2 border-black bg-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-white"
            >
              Start Your Free Week
            </motion.a>
            <span style={{ fontFamily: TIMES }} className="text-sm italic text-black">
              No experience needed — every workout scales.
            </span>
          </div>
        </div>

        {/* ── scorecard ──────────────────────────────────── */}
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          whileHover={{ y: -4 }}
          className="relative self-start"
        >
          <div className="absolute -top-7 -right-4 z-10 h-24 w-24 rotate-12" style={{ backgroundColor: YELLOW, clipPath: BURST }}>
            <div className="flex h-full w-full flex-col items-center justify-center text-center leading-none">
              <span style={{ fontFamily: HELV }} className="text-[12px] font-bold text-black">NEW!</span>
              <span style={{ fontFamily: HELV }} className="mt-1 text-[8px] font-bold uppercase text-black">posted<br />nightly</span>
            </div>
          </div>

          <div className="border-2 border-black bg-white" style={{ boxShadow: '8px 8px 0 #000' }}>
            <div className="flex items-center justify-between border-b-2 border-black bg-white px-4 py-2">
              <span style={{ fontFamily: HELV }} className="text-xs font-bold uppercase tracking-widest text-black">
                Scorecard — {wod?.day ?? ''}
              </span>
              <Zap size={14} strokeWidth={2.5} />
            </div>

            <div className="bg-[#c0d4a7] px-4 py-3">
              <div style={{ fontFamily: HELV }} className="grid grid-cols-[72px_1fr_auto] gap-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-black/60">
                <span>Reps</span><span>Movement</span><span>Load</span>
              </div>
              {moves.map((m, i) => (
                <div
                  key={`${m.move}-${i}`}
                  className="-mx-2 grid grid-cols-[72px_1fr_auto] items-baseline gap-2 border-t-2 border-black/60 px-2 py-2 transition-colors duration-300"
                  style={{ backgroundColor: i === hotRow ? YELLOW : 'transparent' }}
                >
                  <span style={{ fontFamily: HELV }} className="text-xs font-bold text-black">{m.reps}</span>
                  <span style={{ fontFamily: TIMES }} className="text-base font-bold text-black">{m.move}</span>
                  <span style={{ fontFamily: TIMES }} className="text-sm italic text-black">{m.load || '—'}</span>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-black bg-white px-4 py-3">
              <p style={{ fontFamily: TIMES }} className="text-sm italic leading-snug text-black">
                <span style={{ fontFamily: HELV }} className="mr-1 text-[10px] font-bold not-italic uppercase tracking-widest">Coach's note:</span>
                {wod?.note ?? ''}
              </p>
            </div>

            <div className="border-t-2 border-black bg-[#d77a7a] px-4 py-2">
              <p style={{ fontFamily: TIMES }} className="text-xs leading-snug text-black">
                <span style={{ fontFamily: HELV }} className="mr-1 text-[10px] font-bold uppercase tracking-widest">Scaled:</span>
                {wod?.scaling ?? ''}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
