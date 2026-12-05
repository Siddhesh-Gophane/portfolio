import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { EducationFooterSection } from './components/sections/EducationFooterSection';

const SceneCanvas = lazy(() =>
  import('./components/3d/SceneCanvas').then((mod) => ({ default: mod.SceneCanvas }))
);
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ContactModal } from './components/ui/ContactModal';
import { Navbar } from './components/ui/Navbar';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import { ToastProvider } from './components/ui/ToastProvider';
import { resumeData, type ProjectItem } from './data/resumeData';
import { sceneState } from './utils/scrollStore';

const PortfolioContent: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Initialize Lenis smooth scrolling & synchronize with 3D sceneState
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ progress, velocity }: { progress: number; velocity: number }) => {
      sceneState.scrollProgress = Number.isFinite(progress) ? progress : 0;
      sceneState.scrollVelocity = Number.isFinite(velocity) ? velocity : 0;
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scrolling while any modal is open
  useEffect(() => {
    const anyModalOpen = contactOpen || resumeOpen || selectedProject !== null;
    if (anyModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [contactOpen, resumeOpen, selectedProject]);

  // Track pointer position globally so the 3D scene reacts smoothly even over foreground cards
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Active section spy via IntersectionObserver
  useEffect(() => {
    const sectionIds = resumeData.navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id);
          const idx = sectionIds.indexOf(id);
          if (idx >= 0) sceneState.activeSectionIndex = idx;
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.55],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#05070A] text-slate-100">
      {/* Persistent Interactive 3D Backdrop */}
      <Suspense fallback={<div className="no-print pointer-events-none fixed inset-0 z-0 bg-[#05070A]" />}>
        <SceneCanvas />
      </Suspense>

      {/* Foreground Content */}
      <div className="no-print relative z-10">
        <Navbar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroSection
            onExploreProjects={() => handleNavigate('projects')}
            onOpenContact={() => setContactOpen(true)}
          />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
          <EducationFooterSection
            onNavigate={handleNavigate}
            onOpenResume={() => setResumeOpen(true)}
            onOpenContact={() => setContactOpen(true)}
          />
        </main>
      </div>

      {/* Interactive Modals */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onContact={() => setContactOpen(true)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <ToastProvider>
      <PortfolioContent />
    </ToastProvider>
  );
}

export default App;
