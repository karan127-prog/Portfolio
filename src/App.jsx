import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import StarfieldBackground from './components/StarfieldBackground';
import CursorSparkles from './components/CursorSparkles';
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
import ResumeModal from './components/ResumeModal';
import QRModal from './components/QRModal';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const handleSelectSkill = (skill) => {
    setSelectedSkill(skill);
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#020204] text-[#f2eff7]">
        <StarfieldBackground />
        <CursorSparkles />
        <Preloader onComplete={() => setLoaded(true)} />
        <AmbientCursor />
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          onOpenQR={() => setQrOpen(true)}
        />
        <SocialRail />
        <SectionIndicator />
        <main className="relative z-20">
          <HeroAboutStage ready={loaded} />
          <Capabilities />
          <Journey />
          <WorkShowcase
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
          />
          <TechOrbs onSelectSkill={handleSelectSkill} />
        </main>
        <Contact onOpenQR={() => setQrOpen(true)} />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <QRModal open={qrOpen} onClose={() => setQrOpen(false)} />
      </div>
    </MotionConfig>
  );
}
