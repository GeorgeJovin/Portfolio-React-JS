import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/sections/Footer';
import { ParticleCanvas } from '../components/common/ParticleCanvas';
import { CustomCursor } from '../components/common/CustomCursor';
import { BackToTop } from '../components/common/BackToTop';
import { ResumeModal } from '../components/common/ResumeModal';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { ExperienceTimeline } from '../components/sections/ExperienceTimeline';
import { SkillsGrid } from '../components/sections/SkillsGrid';
import { Services } from '../components/sections/Services';
import { ExperienceHighlights } from '../components/sections/ExperienceHighlights';
import { Certifications } from '../components/sections/Certifications';
import { CurrentFocus } from '../components/sections/CurrentFocus';
import { Contact } from '../components/sections/Contact';

export const MainLayout: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F8FAFC] selection:bg-indigo-600/30 selection:text-cyan-400 overflow-x-hidden font-sans">
      <ParticleCanvas />

      <CustomCursor />

      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      <main className="relative z-10 bg-[#09090B]">
        <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />
        <About />
        <ExperienceTimeline />
        <SkillsGrid />
        <Services />
        <ExperienceHighlights />
        <Certifications />
        <CurrentFocus />
        <Contact onOpenResumeModal={() => setIsResumeModalOpen(true)} />
      </main>

      <Footer />

      <BackToTop />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
};
