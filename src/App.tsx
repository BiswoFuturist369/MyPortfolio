import { useCallback, useState } from 'react';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { Preloader } from './components/Preloader';
import { DottedPortraitHero } from './components/DottedPortraitHero';
import { CosmosGallery } from './components/CosmosGallery';
import { WorkIndex } from './components/WorkIndex';
import { SkillReels3D } from './components/SkillReels3D';
import { KineticWritingBanner } from './components/KineticWritingBanner';
import { AboutAndJourney } from './components/AboutAndJourney';
import { FooterCTA } from './components/FooterCTA';
import { ProjectDrawer } from './components/ProjectDrawer';

export default function App() {
  const [ready, setReady] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleExploreWork = useCallback(() => {
    const el = document.getElementById('cosmos');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNextProject = useCallback(() => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    setActiveProject(PROJECTS[(idx + 1) % PROJECTS.length]);
  }, [activeProject]);

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f4f3ef]">
      {/* Subtle obsidian grain overlay */}
      <div className="grain-overlay" />

      {/* Opening geometric monogram loader */}
      <Preloader onComplete={handleLoaderComplete} />

      <main>
        {/* Hero — Interactive Dotted Mosaic Portrait */}
        <DottedPortraitHero ready={ready} onExploreWork={handleExploreWork} />

        {/* Chapter 01 — 3D Fly-Through Project Cosmos */}
        <CosmosGallery
          onSelectProject={setActiveProject}
          activeProjectId={activeProject?.id ?? null}
        />

        {/* Chapter 02 — Selected Works Full Index */}
        <WorkIndex onSelectProject={setActiveProject} />

        {/* Kinetic Masked Writing Animation (inspired by writting.mp4) */}
        <KineticWritingBanner />

        {/* Chapter 03 — 3D Animated Skill Reels Cinema */}
        <SkillReels3D />

        {/* Chapters 04–06 — Matrix, Hackathons, Certs & About */}
        <AboutAndJourney />
      </main>

      {/* Chapter 07 — Contact & Social Finale */}
      <FooterCTA />

      {/* Split-screen left-side Case Study Drawer */}
      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={handleNextProject}
      />
    </div>
  );
}
