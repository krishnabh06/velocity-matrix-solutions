import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import gymFloorImg from '../assets/gym_floor_crossfit.jpg';

const INK = '#000000';
const RED = '#e91d2a';
const YELLOW = '#fcc20f';
const SAGE = '#b3bd95';

const TNR = "'Times New Roman', Times, serif";

const PERKS = [
  '7 days of unlimited coached classes',
  'Free 1-on-1 foundations session with a certified coach',
  'Full open-gym floor access for the whole week',
  'No contract. No card. Just show up and work.',
];

const LEVELS = [
  'Brand new to CrossFit',
  'Some experience (under 1 year)',
  'Experienced (1+ years)',
  'Dropping in from another box',
];

const inputClass =
  'w-full bg-white text-black border-2 border-black rounded-none px-2 py-2 text-[15px] leading-snug outline-none transition-shadow duration-150 focus:shadow-[3px_3px_0_#000] placeholder:text-neutral-500';

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-[13px] font-bold uppercase tracking-[0.08em] mb-1 text-black">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-[13px] font-bold" style={{ color: RED }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function FreeTrialFormSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', level: LEVELS[0] });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Tell us your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim()))
      errs.email = 'Enter a valid email address.';
    if (form.phone.trim() && !/^[\d\s()+.-]{7,}$/.test(form.phone.trim()))
      errs.phone = 'Enter a valid phone number.';
    return errs;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  const reset = () => {
    setForm({ name: '', email: '', phone: '', level: LEVELS[0] });
    setErrors({});
    setSubmitted(false);
  };

  const firstName = (form.name.trim().split(/\s+/)[0] || 'athlete');

  return (
    <section
      id="free-trial"
      className="relative border-t-4 bg-white"
      style={{ borderColor: INK, fontFamily: TNR, color: INK }}
    >
      {/* eyebrow ribbon */}
      <div
        className="border-b-2 px-4 py-2 text-center text-[13px] font-bold uppercase tracking-[0.12em]"
        style={{ backgroundColor: SAGE, borderColor: INK }}
      >
        Limited spots per class — claim yours this week
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 md:grid-cols-2 md:py-20 lg:gap-14">
        {/* Left — persuasive copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
        >
          <span
            className="inline-block -rotate-2 border-2 px-3 py-1 text-[13px] font-bold uppercase tracking-[0.1em]"
            style={{ backgroundColor: YELLOW, borderColor: INK, boxShadow: '4px 4px 0 #000' }}
          >
            Free week — no card needed
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-[0.95] md:text-5xl">
            START YOUR FREE WEEK AT THE BOX.
          </h2>

          <p className="mt-5 max-w-md text-[16px] leading-relaxed">
            One full week inside Florida&apos;s top-rated CrossFit box. Real
            coaching, real chalk, real community — on us. Fill out the form and
            we&apos;ll email you a first-class time within 24 hours.
          </p>

          <ul className="mt-6 space-y-2.5">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-[15px] leading-snug">
                <span
                  className="mt-1 inline-block h-3 w-3 shrink-0 border-2"
                  style={{ backgroundColor: RED, borderColor: INK }}
                />
                {perk}
              </li>
            ))}
          </ul>

          <div
            className="mt-8 overflow-hidden border-2 bg-black"
            style={{ borderColor: INK, boxShadow: '8px 8px 0 #000' }}
          >
            <img
              src={gymFloorImg}
              alt="Athletes training on the gym floor"
              className="h-44 w-full object-cover md:h-52"
              loading="lazy"
            />
            <p className="px-3 py-2 text-[13px] font-bold uppercase tracking-[0.1em] text-white">
              The floor, mid-WOD — this could be you
            </p>
          </div>
        </motion.div>

        {/* Right — form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative"
        >
          {submitted ? (
            <div
              className="border-2 bg-white"
              style={{ borderColor: INK, boxShadow: '8px 8px 0 #000' }}
            >
              <div
                className="border-b-2 px-4 py-3 text-[15px] font-bold uppercase tracking-[0.08em]"
                style={{ backgroundColor: YELLOW, borderColor: INK }}
              >
                You&apos;re on the roster!
              </div>
              <div className="p-6 text-center">
                <div
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2"
                  style={{ backgroundColor: RED, borderColor: INK, boxShadow: '4px 4px 0 #000' }}
                >
                  <Check className="h-8 w-8 text-white" strokeWidth={3} />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold leading-tight">
                  See you at the box, {firstName}.
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed">
                  Your free week is locked in. Watch{' '}
                  <span className="font-bold">{form.email.trim()}</span> — your
                  first-class time and what-to-bring checklist are on the way.
                </p>
                <motion.button
                  type="button"
                  onClick={reset}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 border-2 bg-white px-6 py-2.5 text-[13px] font-bold uppercase tracking-[0.08em] text-black transition-all duration-200 hover:bg-neutral-100"
                  style={{ borderColor: INK, boxShadow: '4px 4px 0 #000' }}
                >
                  Register another athlete
                </motion.button>
              </div>
            </div>
          ) : (
            <div
              className="relative border-2 bg-white"
              style={{ borderColor: INK, boxShadow: '8px 8px 0 #000' }}
            >
              <span
                className="absolute -top-4 right-4 rotate-3 border-2 px-2 py-0.5 text-[12px] font-bold uppercase tracking-[0.1em]"
                style={{ backgroundColor: YELLOW, borderColor: INK, boxShadow: '3px 3px 0 #000' }}
              >
                New!
              </span>

              <div
                className="border-b-2 px-4 py-3 text-white"
                style={{ backgroundColor: RED, borderColor: INK }}
              >
                <span className="text-[15px] font-bold uppercase tracking-[0.08em]">
                  Free week sign-up
                </span>
                <span className="mt-0.5 block text-[13px] font-normal normal-case tracking-normal">
                  Takes 30 seconds. Zero commitment.
                </span>
              </div>

              <form onSubmit={onSubmit} noValidate className="space-y-4 p-5 md:p-6">
                <Field label="Full name *" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Alex Rivera"
                    autoComplete="name"
                    className={inputClass}
                    style={{ fontFamily: TNR }}
                  />
                </Field>

                <Field label="Email *" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputClass}
                    style={{ fontFamily: TNR }}
                  />
                </Field>

                <Field label="Phone (optional)" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="(555) 555-5555"
                    autoComplete="tel"
                    className={inputClass}
                    style={{ fontFamily: TNR }}
                  />
                </Field>

                <Field label="Experience level">
                  <select
                    value={form.level}
                    onChange={update('level')}
                    className={inputClass}
                    style={{ fontFamily: TNR }}
                  >
                    {LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </Field>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.96 }}
                  className="flex w-full items-center justify-center gap-2 border-2 px-8 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:brightness-110"
                  style={{ backgroundColor: RED, borderColor: INK, boxShadow: '4px 4px 0 #000' }}
                >
                  Claim my free week
                  <ArrowRight className="h-4 w-4" strokeWidth={3} />
                </motion.button>

                <p className="text-center text-[13px] leading-snug">
                  No spam, ever. We&apos;ll email you a first-class time within
                  24 hours.
                </p>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
