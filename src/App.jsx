import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import AmbientCursor from './components/AmbientCursor';
import Navbar from './components/Navbar';
import SocialRail from './components/SocialRail';
import SectionIndicator from './components/SectionIndicator';
import HeroAboutStage from './components/HeroAboutStage';
import Capabilities from './components/Capabilities';
import Journey from './components/Journey';
import WorkShowcase from './components/WorkShowcase';
import TechOrbs from './components/TechOrbs';
import Contact from './components/Contact';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [heroPage, setHeroPage] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0b080c] text-[#eae5ec]">
        <Preloader onComplete={() => setLoaded(true)} />
        <AmbientCursor />
        <Navbar />
        <SocialRail />
        <SectionIndicator heroPage={heroPage} />
        <main className="relative z-20">
          <HeroAboutStage ready={loaded} onPageChange={setHeroPage} />
          <Capabilities />
          <Journey />
          <WorkShowcase />
          <TechOrbs />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
