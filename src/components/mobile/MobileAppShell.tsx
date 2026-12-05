import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Cpu, Download, Home, Layers, MessageSquare, User } from 'lucide-react';
import { resumeData, type ProjectItem } from '../../data/resumeData';
import { cn } from '../../utils/cn';
import { sceneState } from '../../utils/scrollStore';
import { MobileCareerScreen } from './screens/MobileCareerScreen';
import { MobileHomeScreen } from './screens/MobileHomeScreen';
import { MobileProfileScreen } from './screens/MobileProfileScreen';
import { MobileProjectsScreen } from './screens/MobileProjectsScreen';
import { MobileSkillsScreen } from './screens/MobileSkillsScreen';

export type MobileTabId = 'home' | 'skills' | 'career' | 'work' | 'profile';

interface MobileAppShellProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const tabs: {
  id: MobileTabId;
  label: string;
  headerTitle: string;
  headerSubtitle: string;
  sceneDepth: number;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'home',
    label: 'Home',
    headerTitle: 'Siddhesh Gophane',
    headerSubtitle: 'Frontend / React.js Dev',
    sceneDepth: 0.02,
    icon: Home,
  },
  {
    id: 'skills',
    label: 'Skills',
    headerTitle: 'Tech Arsenal',
    headerSubtitle: '6 Engineering Domains',
    sceneDepth: 0.28,
    icon: Cpu,
  },
  {
    id: 'career',
    label: 'Career',
    headerTitle: 'Experience',
    headerSubtitle: 'Shaurya Technosoft',
    sceneDepth: 0.54,
    icon: Briefcase,
  },
  {
    id: 'work',
    label: 'Projects',
    headerTitle: 'Featured Work',
    headerSubtitle: '4 Enterprise & React Apps',
    sceneDepth: 0.78,
    icon: Layers,
  },
  {
    id: 'profile',
    label: 'Connect',
    headerTitle: 'Education & Contact',
    headerSubtitle: 'PVPIT • Pune, India',
    sceneDepth: 0.96,
    icon: User,
  },
];

export const MobileAppShell: React.FC<MobileAppShellProps> = ({
  onSelectProject,
  onOpenContact,
  onOpenResume,
}) => {
  const [activeTab, setActiveTab] = useState<MobileTabId>('home');
  const currentTabMeta = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  // Smoothly drive the 3D holographic core camera & rim lighting when switching mobile app tabs
  useEffect(() => {
    sceneState.scrollProgress = currentTabMeta.sceneDepth;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTabMeta]);

  return (
    <div className="no-print relative z-10 flex min-h-screen flex-col">
      {/* Slim Native Mobile Top App Bar */}
      <header className="safe-top sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070A]/75 px-4 pb-3 backdrop-blur-2xl">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <div className="relative h-9 w-9 shrink-0 rounded-full border border-[#38BDF8]/50 bg-[#0D1117] p-[1.5px] shadow-[0_0_16px_-4px_rgba(56,189,248,0.65)]">
              <img
                src={resumeData.personal.photo}
                alt={resumeData.personal.shortName}
                className="h-full w-full rounded-full object-cover object-top"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#05070A] bg-[#38BDF8]" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">
                {currentTabMeta.headerTitle}
              </p>
              <p className="truncate font-mono text-[10px] text-[#38BDF8]/90">
                {currentTabMeta.headerSubtitle}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Contact Me"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0D1117]/85 text-slate-200 transition-transform active:scale-95"
            >
              <MessageSquare className="h-4 w-4 text-[#EF4444]" />
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Download Resume"
              className="flex h-9 items-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 font-mono text-[11px] font-semibold text-white transition-transform active:scale-95"
            >
              <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>CV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Active App Screen Content */}
      <main className="flex-1 px-4 pb-28 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'home' && (
              <MobileHomeScreen
                onSwitchTab={setActiveTab}
                onOpenContact={onOpenContact}
                onOpenResume={onOpenResume}
              />
            )}
            {activeTab === 'skills' && <MobileSkillsScreen />}
            {activeTab === 'career' && <MobileCareerScreen />}
            {activeTab === 'work' && <MobileProjectsScreen onSelectProject={onSelectProject} />}
            {activeTab === 'profile' && (
              <MobileProfileScreen onOpenContact={onOpenContact} onOpenResume={onOpenResume} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Native Floating Bottom Tab Bar */}
      <nav
        aria-label="Mobile App Navigation"
        className="safe-bottom fixed inset-x-0 bottom-0 z-50 px-3 pt-2"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-center rounded-2xl border border-white/15 bg-[#0A0E15]/92 p-1.5 shadow-[0_14px_45px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 transition-colors',
                  isActive ? 'text-white' : 'text-slate-400'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileBottomTabPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[#38BDF8]/35 bg-gradient-to-b from-[#38BDF8]/20 to-[#38BDF8]/5 shadow-[0_0_20px_-6px_rgba(56,189,248,0.7)]"
                  />
                )}
                <Icon
                  className={cn(
                    'relative z-10 h-[18px] w-[18px] transition-transform',
                    isActive && 'scale-110 text-[#38BDF8]'
                  )}
                />
                <span className="relative z-10 font-mono text-[9.5px] font-medium tracking-tight">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
