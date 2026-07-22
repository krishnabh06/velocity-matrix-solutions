import { motion } from 'framer-motion';
import { Award, Dumbbell, Medal, ShieldCheck } from 'lucide-react';
import coachPortrait from '../assets/gym_coach_portrait.jpg';
import classImg from '../assets/crossfit_training_class.jpg';
import athletesImg from '../assets/athletes_workout_gym.jpg';
import barbellImg from '../assets/barbell_weights_gym.jpg';

// Dell-1996 design system: Times Roman body, Helvetica UI labels, hard black
// frames, flat ribbon-card tints, sharp corners, well-defined drop shadows.
const TIMES = "'Times New Roman', Times, serif";
const HELV = "Helvetica, Arial, sans-serif";

const COACHES = [
  {
    name: 'Ray "Tank" Delgado',
    role: 'Head Coach · Co-Owner',
    photo: coachPortrait,
    tint: '#b3bd95', // tint-sage
    seal: 'CF-L3',
    icon: Medal,
    certs: ['CrossFit Level 3 Trainer', 'USAW Level 2', 'CPR / AED'],
    bio: '12 years coaching, 4× CrossFit Games regional athlete. Runs our competition program and every 5 AM class.',
    years: '12 YRS',
    specialty: 'Competition',
  },
  {
    name: 'Maria Santos',
    role: 'Coach · Nutrition Lead',
    photo: classImg,
    tint: '#d77a7a', // tint-salmon
    seal: 'CF-L2',
    icon: Award,
    certs: ['CrossFit Level 2', 'Precision Nutrition L1', 'CPR / AED'],
    bio: 'Former D1 rower. Leads the foundations course for new members and our 6-week nutrition challenges.',
    years: '8 YRS',
    specialty: 'Nutrition',
  },
  {
    name: 'Jake Okafor',
    role: 'Coach · Gymnastics',
    photo: athletesImg,
    tint: '#9ab6c8', // tint-sky
    seal: 'CF-L2',
    icon: Dumbbell,
    certs: ['CrossFit Level 2', 'CrossFit Gymnastics', 'CPR / AED'],
    bio: 'Ex-collegiate gymnast. Muscle-up and handstand clinics every Saturday at 9 AM — bring chalk.',
    years: '7 YRS',
    specialty: 'Gymnastics',
  },
  {
    name: 'Denise Coleman',
    role: 'Coach · Endurance',
    photo: barbellImg,
    tint: '#e6915d', // tint-peach
    seal: 'CF-L1',
    icon: ShieldCheck,
    certs: ['CrossFit Level 1', 'Pose Running Method', 'CPR / AED'],
    bio: 'Ultrarunner. Builds your engine — endurance WODs, mobility work, and the masters (55+) class.',
    years: '6 YRS',
    specialty: 'Endurance',
  },
];

const STARBURST =
  'polygon(50% 0%, 61% 12%, 75% 5%, 82% 20%, 97% 22%, 95% 38%, 100% 50%, 95% 62%, 97% 78%, 82% 80%, 75% 95%, 61% 88%, 50% 100%, 39% 88%, 25% 95%, 18% 80%, 3% 78%, 5% 62%, 0% 50%, 5% 38%, 3% 22%, 18% 20%, 25% 5%, 39% 12%)';

function CoachCard({ coach, index }) {
  const Icon = coach.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      className={index % 2 === 1 ? 'lg:mt-10' : ''}
    >
      <motion.article
        whileHover={{ y: -6, rotate: -0.5 }}
        transition={{ type: 'spring', stiffness: 400, damping: 14 }}
        className="group border-2 border-black bg-white shadow-[6px_6px_0_#000] transition-shadow duration-200 hover:shadow-[10px_10px_0_#000]"
      >
        {/* ribbon-card-title */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-white px-3 py-2 transition-colors duration-150 group-hover:bg-[#e91d2a] group-hover:text-white">
          <h3 className="text-sm font-bold leading-tight" style={{ fontFamily: HELV }}>
            {coach.name}
          </h3>
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        </div>

        {/* photo with beveled black frame + cert seal */}
        <div className="relative border-b-2 border-black">
          <img
            src={coach.photo}
            alt={`${coach.name} coaching at the box`}
            className="h-48 w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute -right-3 -top-4 flex h-14 w-14 rotate-12 items-center justify-center rounded-full border-2 border-black bg-[#e91d2a] text-[11px] font-bold text-white shadow-[3px_3px_0_#000]"
            style={{ fontFamily: HELV }}
            aria-label={`Certified ${coach.seal}`}
          >
            {coach.seal}
          </div>
          <div
            className="absolute bottom-2 left-2 border-2 border-black bg-[#fcc20f] px-2 py-0.5 text-[11px] font-bold uppercase"
            style={{ fontFamily: HELV }}
          >
            {coach.specialty}
          </div>
        </div>

        {/* ribbon-card-body (tinted) */}
        <div className="px-4 py-3" style={{ backgroundColor: coach.tint }}>
          <p className="text-sm leading-snug text-black" style={{ fontFamily: TIMES }}>
            {coach.bio}
          </p>
          <ul className="mt-3 space-y-1.5 border-t-2 border-black pt-3">
            {(coach.certs ?? []).map((cert) => (
              <li
                key={cert}
                className="flex items-center gap-2 text-sm text-black"
                style={{ fontFamily: TIMES }}
              >
                <span className="inline-block h-2 w-2 shrink-0 bg-black" aria-hidden="true" />
                {cert}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between text-[11px] font-bold uppercase" style={{ fontFamily: HELV }}>
            <span>{coach.role}</span>
            <span className="border-2 border-black bg-white px-1.5 py-0.5">{coach.years}</span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function CoachProfilesSection() {
  return (
    <section id="coaches" className="border-t-8 border-black bg-white py-12">
      <div className="mx-auto max-w-6xl px-4">
        {/* section eyebrow band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative mb-10 border-2 border-black bg-[#8e8a25] px-4 py-6 shadow-[6px_6px_0_#000]"
        >
          <h2
            className="text-3xl font-bold leading-none text-black sm:text-4xl"
            style={{ fontFamily: TIMES }}
          >
            MEET THE COACHES
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-snug text-black" style={{ fontFamily: TIMES }}>
            Every class is led by a certified CrossFit trainer — never supervised from behind a desk.
            Background-checked, CPR/AED certified, and coached by humans who train here too.
          </p>
          {/* hand-cut sticker burst */}
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 8 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.25 }}
            className="absolute -top-6 right-4 flex h-24 w-24 items-center justify-center bg-[#fcc20f] p-3 text-center text-[11px] font-bold leading-tight text-black"
            style={{ clipPath: STARBURST, fontFamily: HELV }}
          >
            100%
            <br />
            CERTIFIED!
          </motion.div>
        </motion.div>

        {/* coach ribbon-cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {(COACHES ?? []).map((coach, i) => (
            <CoachCard key={coach.name} coach={coach} index={i} />
          ))}
        </div>

        {/* trust strip + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mt-12 flex flex-col items-start justify-between gap-4 border-2 border-black bg-black px-4 py-4 shadow-[6px_6px_0_rgba(0,0,0,0.35)] sm:flex-row sm:items-center"
        >
          <p className="text-base leading-snug text-white" style={{ fontFamily: TIMES }}>
            Not sure who you click with?{' '}
            <span className="font-bold text-[#e91d2a]">Your free week includes a 1-on-1 intro session</span>{' '}
            with the coach of your choice.
          </p>
          <motion.a
            href="#free-trial"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="inline-block shrink-0 border-2 border-black bg-[#e91d2a] px-5 py-2 text-sm font-bold text-white shadow-[4px_4px_0_#fcc20f] transition-colors duration-150 hover:bg-[#c81520]"
            style={{ fontFamily: HELV }}
          >
            CLAIM FREE WEEK →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
