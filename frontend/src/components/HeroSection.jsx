import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Star } from 'lucide-react';
import gymFloor from '../assets/gym_floor_crossfit.jpg';
import athletes from '../assets/athletes_workout_gym.jpg';
import barbell from '../assets/barbell_weights_gym.jpg';
import trainingClass from '../assets/crossfit_training_class.jpg';

const SERIF = '"Times New Roman", Times, serif';
const SANS = 'Helvetica, Arial, sans-serif';

const INK = '#000000';
const RED = '#e91d2a';
const YELLOW = '#fcc20f';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function HazardStripe() {
  return (
    <div
      aria-hidden="true"
      className="h-2.5 w-full"
      style={{
        background: `repeating-linear-gradient(45deg, ${YELLOW} 0 14px, ${INK} 14px 28px)`,
      }}
    />
  );
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  const scrollToTrial = (e) => {
    if (e) e.preventDefault();
    const el = typeof document !== 'undefined' ? document.getElementById('free-trial') : null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (typeof window !== 'undefined') {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const scrollDown = () => {
    if (typeof window !== 'undefined') {
      window.scrollBy({ top: Math.round(window.innerHeight * 0.9), behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      className="w-full bg-black p-2 md:p-3"
    >
      <div className="border-2 border-black bg-white">
        <HazardStripe />

        <div className="grid lg:grid-cols-2">
          {/* ── LEFT: message + CTAs ─────────────────────────────── */}
          <div className="flex flex-col justify-center gap-5 p-6 md:p-10 lg:p-12">
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span
                className="inline-block border-2 border-black px-2 py-1 text-[11px] font-bold uppercase"
                style={{ fontFamily: SANS, background: YELLOW, color: INK, boxShadow: '3px 3px 0 #000' }}
              >
                New!
              </span>
              <span
                className="text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ fontFamily: SANS, color: INK }}
              >
                CrossFit • Florida • Coach-Led Daily
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-extrabold uppercase leading-[0.98] md:text-5xl xl:text-6xl"
              style={{ fontFamily: SERIF, color: INK }}
            >
              Florida&rsquo;s Top-Rated CrossFit Box —{' '}
              <span
                className="inline-block -rotate-1 px-2"
                style={{ background: YELLOW, color: INK, boxShadow: '4px 4px 0 #000' }}
              >
                Start Your Free Week
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-base leading-relaxed md:text-lg"
              style={{ fontFamily: SERIF, color: INK }}
            >
              Coach-led classes, a fresh WOD on the board every morning, and 24/7 open-gym
              access — built on concrete, chalk, and a community that shows up. Your first
              week is free. No contracts, no egos, just work.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
              <motion.a
                href="#free-trial"
                onClick={scrollToTrial}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="inline-flex items-center gap-2 border-2 border-black px-8 py-3.5 text-[13px] font-bold uppercase text-white transition-colors duration-150 hover:bg-[#e91d2a]"
                style={{ fontFamily: SANS, background: INK, boxShadow: `6px 6px 0 ${YELLOW}` }}
              >
                Start Your Free Week
                <ArrowRight size={15} strokeWidth={2.75} aria-hidden="true" />
              </motion.a>

              <motion.button
                type="button"
                onClick={scrollDown}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                className="inline-flex items-center gap-2 border-2 border-black bg-white px-8 py-3.5 text-[13px] font-bold uppercase transition-colors duration-150 hover:bg-[#fcc20f]"
                style={{ fontFamily: SANS, color: INK, boxShadow: '6px 6px 0 #000' }}
              >
                See Today&rsquo;s WOD
                <ArrowDown size={15} strokeWidth={2.75} aria-hidden="true" />
              </motion.button>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-2">
              <span className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} color={INK} fill={YELLOW} strokeWidth={2} />
                ))}
              </span>
              <span
                className="text-[11px] font-bold uppercase tracking-[0.12em]"
                style={{ fontFamily: SANS, color: INK }}
              >
                Top-rated by Florida members
              </span>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-2">
              <div className="flex items-end gap-3">
                {[
                  { src: athletes, alt: 'Athletes mid-workout on the gym floor', tilt: '-2deg' },
                  { src: barbell, alt: 'Loaded barbell and bumper plates', tilt: '1.5deg' },
                  { src: trainingClass, alt: 'Coach-led CrossFit class in session', tilt: '-1deg' },
                ].map((t) => (
                  <motion.img
                    key={t.src}
                    src={t.src}
                    alt={t.alt}
                    whileHover={{ y: -4, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    className="h-14 w-20 border-2 border-black object-cover md:h-16 md:w-24"
                    style={{ boxShadow: '4px 4px 0 #000', rotate: t.tilt }}
                  />
                ))}
              </div>
              <p
                className="mt-2 text-[11px] uppercase tracking-[0.1em]"
                style={{ fontFamily: SANS, color: INK }}
              >
                The floor • The iron • The class — shot inside the box
              </p>
            </motion.div>
          </div>

          {/* ── RIGHT: gym floor visual ──────────────────────────── */}
          <motion.div
            variants={fadeUp}
            className="relative min-h-[340px] border-t-2 border-black lg:min-h-[620px] lg:border-l-2 lg:border-t-0"
          >
            <img
              src={gymFloor}
              alt="Inside the box — rigs, barbells and open gym floor"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: 'contrast(1.08) saturate(0.85)' }}
            />

            {/* FREE WEEK! starburst sticker */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: -10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.45 }}
              whileHover={{ scale: 1.08, rotate: -4 }}
              className="absolute left-5 top-6 flex h-28 w-28 items-center justify-center md:h-32 md:w-32"
              style={{
                background: YELLOW,
                clipPath:
                  'polygon(50% 0%, 61% 12%, 75% 6%, 79% 21%, 93% 20%, 91% 35%, 100% 45%, 93% 57%, 98% 70%, 84% 74%, 82% 89%, 68% 84%, 60% 98%, 50% 87%, 40% 98%, 32% 84%, 18% 89%, 16% 74%, 2% 70%, 7% 57%, 0% 45%, 9% 35%, 7% 20%, 21% 21%, 25% 6%, 39% 12%)',
                filter: 'drop-shadow(4px 4px 0 #000)',
              }}
            >
              <span
                className="text-center text-[13px] font-bold uppercase leading-tight md:text-sm"
                style={{ fontFamily: SANS, color: INK }}
              >
                Free
                <br />
                Week!
              </span>
            </motion.div>

            {/* 24/7 ACCESS cert seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.6 }}
              className="absolute bottom-6 right-6"
            >
              <motion.div
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                className="flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-black"
                style={{ background: RED, boxShadow: '5px 5px 0 #000' }}
              >
                <span
                  className="text-center text-[11px] font-bold uppercase leading-tight text-white"
                  style={{ fontFamily: SANS }}
                >
                  24/7
                  <br />
                  Access
                </span>
              </motion.div>
            </motion.div>

            {/* caption plate */}
            <div
              className="absolute bottom-6 left-6 border-2 border-black bg-white px-3 py-1.5 text-[11px] font-bold uppercase"
              style={{ fontFamily: SANS, color: INK, boxShadow: '3px 3px 0 #000' }}
            >
              The box — Florida
            </div>
          </motion.div>
        </div>

        {/* ── red CTA block strip ────────────────────────────────── */}
        <div
          className="flex flex-col items-start justify-between gap-3 border-t-2 border-black px-6 py-4 md:flex-row md:items-center md:px-10 lg:px-12"
          style={{ background: RED }}
        >
          <p
            className="text-sm font-bold uppercase tracking-[0.08em] text-white md:text-base"
            style={{ fontFamily: SANS }}
          >
            First week free — every class, every level. Drop in or go monthly.
          </p>
          <motion.a
            href="#free-trial"
            onClick={scrollToTrial}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            className="inline-flex shrink-0 items-center gap-2 border-2 border-black px-5 py-2 text-[12px] font-bold uppercase text-white transition-colors duration-150 hover:bg-[#fcc20f] hover:text-black"
            style={{ fontFamily: SANS, background: INK, boxShadow: `4px 4px 0 ${YELLOW}` }}
          >
            Claim yours
            <ArrowRight size={14} strokeWidth={2.75} aria-hidden="true" />
          </motion.a>
        </div>

        <HazardStripe />
      </div>
    </motion.section>
  );
}
