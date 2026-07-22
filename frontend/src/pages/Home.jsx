import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import WODTicker from '../components/WODTicker';
import ClassScheduleSection from '../components/ClassScheduleSection';
import CoachProfilesSection from '../components/CoachProfilesSection';
import EventsCalendarSection from '../components/EventsCalendarSection';
import MemberGallerySection from '../components/MemberGallerySection';
import FreeTrialFormSection from '../components/FreeTrialFormSection';
import Footer from '../components/Footer';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

export default function Home() {
  return (
    <div
      className="bg-white text-black"
      style={{ fontFamily: '"Times New Roman", Times, serif' }}
    >
      <Header />

      <HeroSection />

      <motion.div {...fadeUp}>
        <WODTicker />
      </motion.div>

      <motion.div {...fadeUp}>
        <ClassScheduleSection />
      </motion.div>

      <motion.div {...fadeUp}>
        <CoachProfilesSection />
      </motion.div>

      <motion.div {...fadeUp}>
        <EventsCalendarSection />
      </motion.div>

      <motion.div {...fadeUp}>
        <MemberGallerySection />
      </motion.div>

      <motion.div {...fadeUp} id="free-trial">
        <FreeTrialFormSection />
      </motion.div>

      <Footer />
    </div>
  );
}
