import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';

import imgClass from '../assets/crossfit_training_class.jpg';
import imgAthletes from '../assets/athletes_workout_gym.jpg';
import imgBarbell from '../assets/barbell_weights_gym.jpg';
import imgFloor from '../assets/gym_floor_crossfit.jpg';
import imgCoach from '../assets/gym_coach_portrait.jpg';
import imgConcrete from '../assets/concrete_industrial_texture.jpg';

// dell-1996 type stacks — system fonts, no webfont loading (per design system)
const DISPLAY = { fontFamily: "'Arial Black', Arial, sans-serif", fontWeight: 900, lineHeight: 1.05 };
const UI_LABEL = { fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em' };
const BODY = { fontFamily: "'Times New Roman', Times, serif" };

const MEMBERS = [
  {
    src: imgAthletes,
    alt: 'Members finishing a Saturday partner workout together',
    title: 'SATURDAY PARTNER WOD',
    caption: 'The 9AM crew after Murph prep. Nobody scaled the last round.',
    plate: 'bg-[#b3bd95]', // sage
  },
  {
    src: imgBarbell,
    alt: 'Loaded barbell on the platform during PR day',
    title: 'PR BELL DAY',
    caption: 'Renee\u2019s 185 lb clean. The whole floor stopped to watch.',
    plate: 'bg-[#d77a7a]', // salmon
  },
  {
    src: imgFloor,
    alt: 'Athletes spread out across the gym floor mid-workout',
    title: 'THE 6AM CLASS',
    caption: 'Lights on at 5:30. Every rep counted, every morning.',
    plate: 'bg-[#9ab6c8]', // sky
  },
  {
    src: imgCoach,
    alt: 'Coach running the free Sunday barbell clinic',
    title: 'OPEN GYM, SUNDAY',
    caption: 'Free barbell clinic. Bring your questions, leave with a PR plan.',
    plate: 'bg-[#e6915d]', // peach
  },
];

function Sticker({ children, className = '' }) {
  return (
    <span
      className={`inline-block bg-[#fcc20f] text-black border-[3px] border-black px-2 py-1 shadow-[4px_4px_0_#000] ${className}`}
      style={UI_LABEL}
    >
      {children}
    </span>
  );
}

function GalleryCard({ item, className = '' }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -6, rotate: -0.75 }}
      className={`group bg-white border-[3px] border-black shadow-[8px_8px_0_#000] ${className}`}
    >
      <div className="overflow-hidden border-b-[3px] border-black">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="w-full aspect-[4/3] object-cover grayscale-[20%] contrast-105 transition-all duration-300 group-hover:grayscale-0 group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className={`px-3 py-2 transition-colors duration-150 group-hover:bg-[#fcc20f] ${item.plate}`}>
        <span className="block text-black uppercase" style={UI_LABEL}>{item.title}</span>
        <span className="block text-black text-[13px] leading-snug" style={BODY}>{item.caption}</span>
      </figcaption>
    </motion.figure>
  );
}

export default function MemberGallerySection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      className="bg-white"
      aria-label="Member photo gallery"
    >
      {/* Section eyebrow — full-width ribbon block */}
      <div className="border-y-[3px] border-black bg-[#d77a7a]">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <h2 className="text-black text-[28px] md:text-[36px] uppercase" style={DISPLAY}>
            Member Gallery
          </h2>
          <motion.span
            initial={{ rotate: -6, scale: 0.8, opacity: 0 }}
            whileInView={{ rotate: -3, scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.2 }}
          >
            <Sticker>SHOT ON MEMBERS&rsquo; PHONES</Sticker>
          </motion.span>
        </div>
      </div>

      {/* Split composition — intro + featured photo left, staggered wall right */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-start">
        {/* Left: copy + featured shot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 lg:sticky lg:top-24"
        >
          <h3 className="text-black text-[24px] uppercase mb-4" style={DISPLAY}>
            No stock photos. That&rsquo;s really us.
          </h3>
          <p className="text-black text-[15px] leading-relaxed mb-3" style={BODY}>
            Every shot on this wall came off a member&rsquo;s phone &mdash; chalk dust, bad
            lighting, 5AM bedhead and all. This is what training here actually looks like:
            real people in Florida heat, doing hard work together.
          </p>
          <p className="text-black text-[15px] leading-relaxed mb-6" style={BODY}>
            No models. No retouching. Just the crew you&rsquo;ll be standing next to.
          </p>

          <motion.figure
            whileHover={{ y: -6, rotate: 0.75 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="group bg-white border-[3px] border-black shadow-[10px_10px_0_#000] mb-6"
          >
            <div className="overflow-hidden border-b-[3px] border-black">
              <img
                src={imgClass}
                alt="A full fundamentals class training together on the gym floor"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover grayscale-[20%] transition-all duration-300 group-hover:grayscale-0 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-3 py-2 bg-[#c0d4a7] transition-colors duration-150 group-hover:bg-[#fcc20f]">
              <span className="block text-black uppercase" style={UI_LABEL}>FUNDAMENTALS &mdash; WEEK 1</span>
              <span className="block text-black text-[13px] leading-snug" style={BODY}>
                Day-one athletes drilling the hook grip. Everybody starts here.
              </span>
            </figcaption>
          </motion.figure>

          <a
            href="#free-trial"
            className="inline-flex items-center gap-2 text-[#0000ee] underline text-[15px] hover:bg-[#fcc20f] hover:text-black hover:no-underline px-1 -ml-1 transition-colors"
            style={BODY}
          >
            Want your photo on this wall? Start your free week
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </motion.div>

        {/* Right: staggered photo wall */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <GalleryCard item={MEMBERS[0]} />
            <GalleryCard item={MEMBERS[2]} />
          </div>
          <div className="flex flex-col gap-8 sm:mt-12">
            <GalleryCard item={MEMBERS[1]} />
            <GalleryCard item={MEMBERS[3]} />
          </div>
        </div>
      </div>

      {/* Concrete ticker strip */}
      <div className="relative border-t-[3px] border-black overflow-hidden">
        <img
          src={imgConcrete}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        <p
          className="relative text-center py-4 px-4 text-[#fcc20f] uppercase flex items-center justify-center gap-3"
          style={{ ...UI_LABEL, fontSize: 13, letterSpacing: '0.18em' }}
        >
          <Camera size={16} strokeWidth={2.5} />
          Chalk up. Tag the box. Get on the wall.
          <Camera size={16} strokeWidth={2.5} />
        </p>
      </div>
    </motion.section>
  );
}
