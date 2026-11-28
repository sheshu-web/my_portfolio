import React, { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { HobbiesSection } from './components/HobbiesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import type { PortfolioProject } from './data/projectsData';

declare global {
  interface Window {
    __initLivingPortrait?: () => void;
    __faceEngine?: boolean;
  }
}

export function App() {
  const [activePreview, setActivePreview] = useState<{
    project: PortfolioProject;
    categoryProjects: PortfolioProject[];
  } | null>(null);

  useEffect(() => {
    window.__initLivingPortrait?.();
  }, []);

  const handleScrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProject = (
    project: PortfolioProject,
    categoryProjects: PortfolioProject[]
  ) => {
    setActivePreview({ project, categoryProjects });
  };

  return (
    <main
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      {/* Home → About Me → Services → Projects → Hobbies → Contact */}
      <HeroSection onOpenContact={handleScrollToContact} />
      <AboutSection onOpenContact={handleScrollToContact} />
      <ServicesSection onOpenContact={handleScrollToContact} />
      <ProjectsSection
        onSelectProject={handleSelectProject}
        onOpenContact={handleScrollToContact}
      />
      <HobbiesSection />
      <ContactSection />

      <ProjectModal
        project={activePreview?.project ?? null}
        categoryProjects={activePreview?.categoryProjects ?? []}
        onSelectProject={(project) =>
          setActivePreview((prev) =>
            prev ? { ...prev, project } : { project, categoryProjects: [project] }
          )
        }
        onClose={() => setActivePreview(null)}
      />
    </main>
  );
}

export default App;
