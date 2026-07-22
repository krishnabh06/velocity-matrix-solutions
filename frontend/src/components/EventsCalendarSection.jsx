import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Check, ArrowRight } from 'lucide-react';
import communityImg from '../assets/crossfit_training_class.jpg';

const TIMES = '"Times New Roman", Times, serif';

const TINTS = {
  Competition: '#d77a7a',
  Community: '#b3bd95',
  Workshop: '#9ab6c8',
  Social: '#e6915d',
  Challenge: '#c0d4a7',
};

const EVENTS = [
  {
    id: 'throwdown',
    featured: true,
    month: 'APR',
    day: '12',
    weekday: 'Saturday',
    title: 'Sunshine State Throwdown',
    category: 'Competition',
    time: '8:00 AM – 2:00 PM',
    place: 'Main Box Floor',
    blurb:
      'Our annual in-house throwdown. Scaled, RX and Masters divisions — sign up at the front desk. Spectators welcome, bring the noise.',
    spots: '24 athlete slots',
  },
  {
    id: 'beach-wod',
    month: 'APR',
    day: '19',
    weekday: 'Saturday',
    title: 'Beach WOD + BBQ',
    category: 'Social',
    time: '9:00 AM',
    place: 'Cocoa Beach, South Lot',
    blurb:
      'Partner workout in the sand, then burgers on the grill. Family and friends welcome — no fitness required for the eating part.',
    spots: 'Open to all',
  },
  {
    id: 'oly-clinic',
    month: 'APR',
    day: '26',
    weekday: 'Saturday',
    title: 'Olympic Lifting Clinic',
    category: 'Workshop',
    time: '10:30 AM – 12:30 PM',
    place: 'Platform Bay',
    blurb:
      'Two hours of snatch and clean & jerk progressions with Coach Rivera. Video review included. All levels — bring your lifting shoes.',
    spots: '12 spots left',
  },
  {
    id: 'bring-friend',
    month: 'MAY',
    day: '02',
    weekday: 'Friday',
    title: 'Bring-a-Friend Friday',
    category: 'Community',
    time: 'All classes, all day',
    place: 'Main Box Floor',
    blurb:
      'Every class runs as a partner WOD. Your friend trains free — no experience needed, just show up 15 minutes early to sign a waiver.',
    spots: 'Free for guests',
  },
  {
    id: 'murph-prep',
    month: 'MAY',
    day: '10',
    weekday: 'Saturday',
    title: 'Murph Prep Seminar',
    category: 'Workshop',
    time: '9:00 AM',
    place: 'Main Box Floor',
    blurb:
      'Strategy, pacing, and scaling options for Memorial Day Murph. We break down partition schemes and run a half-Murph practice.',
    spots: '18 spots left',
  },
  {
    id: 'recovery-sunday',
    month: 'MAY',
    day: '18',
    weekday: 'Sunday',
    title: 'Recovery Sunday: Mobility + Yoga',
    category: 'Community',
    time: '10:00 AM',
    place: 'Mezzanine Studio',
    blurb:
      'An hour of guided mobility work and yoga for lifters. Foam rollers provided. The easiest hour of your training week.',
    spots: 'Open to all',
  },
];

export default function EventsCalendarSection() {
  const [rsvps, setRsvps] = useState(() => new Set());

  const toggleRsvp = (id) => {
    setRsvps((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const scrollToTrial = () => {
    const el = document.getElementById('free-trial');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="events"
      className="relative border-y-8 border-black bg-white"
      style={{ fontFamily: TIMES }}
    >
      {/* ── Section eyebrow ribbon ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.4 }}
        className="flex flex-wrap items-center gap-4 border-b-4 border-black bg-[#8e8a25] px-6 py-6 md:px-12 md:py-8"
      >
        <h2
          className="text-3xl font-black uppercase leading-none text-black md:text-5xl"
          style={{ fontFamily: TIMES }}
        >
          Upcoming Events
        </h2>
        <span
          className="inline-block -rotate-6 border-2 border-black bg-[#fcc20f] px-2 py-1 text-xs font-bold uppercase tracking-wide text-black shadow-[3px_3px_0_#000]"
          style={{ fontFamily: TIMES }}
        >
          Get Involved!
        </span>
        <p className="ml-auto hidden text-sm font-bold uppercase tracking-wide text-black/80 md:block">
          <Calendar className="mr-1 inline-block h-4 w-4 align-[-2px]" />
          Gym + Community Calendar
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[340px_1fr]">
        {/* ── Left rail — black panel ── */}
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="border-b-4 border-black bg-black p-8 text-white lg:sticky lg:top-20 lg:self-start lg:border-b-0 lg:border-r-4"
        >
          <h3 className="text-2xl font-black uppercase leading-tight md:text-3xl">
            More than a workout.
          </h3>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            The box runs on its people. Throwdowns, beach WODs, clinics and
            cookouts — every event on this calendar is built to get you
            sweating next to someone new.
          </p>

          <div className="mt-6 inline-block border-2 border-white px-2 py-1">
            <span className="text-sm font-bold uppercase tracking-wide text-[#e91d2a]">
              Drop-ins always welcome
            </span>
          </div>

          <div className="mt-6 border-4 border-white shadow-[6px_6px_0_#e91d2a]">
            <img
              src={communityImg}
              alt="Members training together in a CrossFit class"
              className="h-44 w-full object-cover"
              loading="lazy"
            />
          </div>

          <p className="mt-6 text-base leading-relaxed text-white/80">
            Not a member yet? Every event is free during your trial week.
          </p>
          <motion.button
            type="button"
            onClick={scrollToTrial}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 border-2 border-white bg-[#e91d2a] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#fcc20f] hover:text-black"
          >
            Claim Your Free Week
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.aside>

        {/* ── Right column — event ribbon cards ── */}
        <div className="space-y-6 p-6 md:p-10">
          {(EVENTS ?? []).map((ev, i) => {
            const joined = rsvps.has(ev.id);
            const tint = ev.featured ? '#e91d2a' : TINTS[ev.category] || '#b3bd95';
            const bodyText = ev.featured ? 'text-white' : 'text-black';
            return (
              <motion.article
                key={ev.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="border-4 border-black bg-white shadow-[6px_6px_0_#000] transition-shadow duration-200 hover:shadow-[9px_9px_0_#000]"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Date badge */}
                  <div
                    className={`flex items-center justify-between gap-2 border-b-4 border-black px-4 py-3 sm:w-28 sm:flex-col sm:justify-center sm:gap-0 sm:border-b-0 sm:border-r-4 sm:py-4 ${
                      ev.featured ? 'bg-black text-[#fcc20f]' : 'bg-[#fcc20f] text-black'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest">
                      {ev.month}
                    </span>
                    <span className="text-4xl font-black leading-none sm:my-1">
                      {ev.day}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wide">
                      {ev.weekday}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="min-w-0 flex-1">
                    {/* Title bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-4 border-black bg-white px-4 py-2">
                      <h3 className="text-lg font-black uppercase leading-tight text-black md:text-xl">
                        {ev.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {ev.featured && (
                          <span className="inline-block rotate-3 border-2 border-black bg-[#fcc20f] px-2 py-0.5 text-[11px] font-bold uppercase text-black shadow-[2px_2px_0_#000]">
                            Featured
                          </span>
                        )}
                        <span
                          className="inline-block border-2 border-black px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-black"
                          style={{ backgroundColor: TINTS[ev.category] || '#b3bd95' }}
                        >
                          {ev.category}
                        </span>
                      </div>
                    </div>

                    {/* Tinted body */}
                    <div
                      className={`px-4 py-3 ${bodyText}`}
                      style={{ backgroundColor: tint }}
                    >
                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-4 w-4" /> {ev.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-4 w-4" /> {ev.place}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-4 w-4" /> {ev.spots}
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          ev.featured ? 'text-white/90' : 'text-black/80'
                        }`}
                      >
                        {ev.blurb}
                      </p>
                      <div className="mt-3">
                        <motion.button
                          type="button"
                          onClick={() => toggleRsvp(ev.id)}
                          whileTap={{ scale: 0.95 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                          className={`inline-flex items-center gap-2 border-2 border-black px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors duration-150 ${
                            joined
                              ? 'bg-[#fcc20f] text-black'
                              : ev.featured
                                ? 'bg-white text-black hover:bg-[#fcc20f]'
                                : 'bg-black text-white hover:bg-[#e91d2a]'
                          }`}
                        >
                          {joined ? (
                            <>
                              <Check className="h-4 w-4" /> You're In — See You There
                            </>
                          ) : (
                            'Count Me In'
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}

          <p className="pt-2 text-sm italic text-black/70">
            Schedule changes are posted on the whiteboard at the box and in the
            members' group every Sunday night.
          </p>
        </div>
      </div>
    </section>
  );
}
