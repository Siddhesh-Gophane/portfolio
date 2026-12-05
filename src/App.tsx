import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MobileAppShell } from './components/mobile/MobileAppShell';
import { EducationFooterSection } from './components/sections/EducationFooterSection';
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
import { useIsMobile } from './hooks/useIsMobile';
import { sceneState } from './utils/scrollStore';

const SceneCanvas = lazy(() =>
  import('./components/3d/SceneCanvas').then((mod) => ({ default: mod.SceneCanvas }))
);

const PortfolioContent: React.FC = () => {
  const isMobile = useIsMobile();
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Desktop-only Lenis smooth scroll synchronized with the 3D scene
  // Mobile uses native touch momentum scroll inside the tabbed app shell
  useEffect(() => {
    if (isMobile) return;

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
  }, [isMobile]);

  // Pause scroll while any modal or bottom sheet is open
  useEffect(() => {
    const anyModalOpen = contactOpen || resumeOpen || selectedProject !== null;
    if (anyModalOpen) {
      lenisRef.current?.stop();
      if (isMobile) document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [contactOpen, resumeOpen, selectedProject, isMobile]);

  // Track pointer position globally so the 3D scene reacts smoothly on desktop & touch taps
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Desktop active section spy via IntersectionObserver
  useEffect(() => {
    if (isMobile) return;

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
  }, [isMobile]);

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

      {/* Distinct Mobile App Experience (< 768px) vs Desktop Web Experience (>= 768px) */}
      {isMobile ? (
        <MobileAppShell
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      ) : (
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
      )}

      {/* Interactive Modals (Centered Dialogs on Desktop, Native Bottom Sheets on Mobile) */}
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
