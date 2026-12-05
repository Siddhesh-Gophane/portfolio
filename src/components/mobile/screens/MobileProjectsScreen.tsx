import React, { useRef, useState } from 'react';
import { ArrowUpRight, CloudSun, Layers, ShoppingCart, Truck, Users } from 'lucide-react';
import { resumeData, type ProjectItem } from '../../../data/resumeData';
import { cn } from '../../../utils/cn';

interface MobileProjectsScreenProps {
  onSelectProject: (project: ProjectItem) => void;
}

const projectIcons: Record<string, React.FC<{ className?: string }>> = {
  'pds-logistics': Truck,
  'employee-management': Users,
  'ecommerce-web-app': ShoppingCart,
  'weather-forecast-app': CloudSun,
};

export const MobileProjectsScreen: React.FC<MobileProjectsScreenProps> = ({ onSelectProject }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.86;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveCard(Math.max(0, Math.min(resumeData.projects.length - 1, idx)));
  };

  const scrollToCard = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.86;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
    setActiveCard(idx);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-0.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">
            Swipe Showcase
          </p>
          <p className="text-xs text-slate-400">Tap any card to open architecture sheet</p>
        </div>
        <span className="rounded-full border border-white/10 bg-[#0D1117]/80 px-2.5 py-1 font-mono text-[10px] text-slate-300">
          {activeCard + 1} / {resumeData.projects.length}
        </span>
      </div>

      {/* Native Horizontal Snap-Scroll Project Deck */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2"
      >
        {resumeData.projects.map((project) => {
          const Icon = projectIcons[project.id] || Layers;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="relative flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117]/88 p-5 text-left backdrop-blur-xl transition-transform active:scale-[0.98]"
            >
              <div
                className={cn(
                  'absolute inset-x-0 top-0 h-1',
                  project.accent === 'crimson'
                    ? 'bg-gradient-to-r from-[#EF4444] to-[#38BDF8]'
                    : 'bg-gradient-to-r from-[#38BDF8] to-[#EF4444]'
                )}
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-2xl border',
                      project.accent === 'crimson'
                        ? 'border-[#EF4444]/35 bg-[#EF4444]/15 text-[#EF4444]'
                        : 'border-[#38BDF8]/35 bg-[#38BDF8]/15 text-[#38BDF8]'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p
                      className={cn(
                        'font-mono text-[10px] font-semibold uppercase tracking-wider',
                        project.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                      )}
                    >
                      {project.subtitle}
                    </p>
                    <p className="text-[11px] text-slate-400">{project.category}</p>
                  </div>
                </div>
                {project.featured && (
                  <span className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#38BDF8]">
                    Flagship
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                {project.title}
              </h3>

              <p className="mt-2 line-clamp-4 flex-1 text-xs leading-relaxed text-slate-300">
                {project.description}
              </p>

              {/* Impact Mini Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {project.impactMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.06] bg-[#05070A]/75 px-2 py-2"
                  >
                    <p className="truncate font-mono text-[8px] uppercase text-slate-500">{m.label}</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] font-semibold text-slate-200">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1">
                {project.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 5 && (
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    +{project.tags.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                <span className="font-mono text-xs font-semibold text-white">Inspect Architecture</span>
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-xl',
                    project.accent === 'crimson'
                      ? 'bg-[#EF4444]/15 text-[#EF4444]'
                      : 'bg-[#38BDF8]/15 text-[#38BDF8]'
                  )}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2">
        {resumeData.projects.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => scrollToCard(idx)}
            aria-label={`View ${project.title}`}
            className={cn(
              'h-2 rounded-full transition-all',
              idx === activeCard ? 'w-7 bg-[#38BDF8]' : 'w-2 bg-white/20'
            )}
          />
        ))}
      </div>

      {/* Quick Tap Index List */}
      <div className="space-y-2 pt-1">
        <p className="px-1 font-mono text-[10px] uppercase tracking-widest text-slate-400">
          All Projects Quick Access
        </p>
        {resumeData.projects.map((project) => {
          const Icon = projectIcons[project.id] || Layers;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0D1117]/75 px-3.5 py-3 text-left backdrop-blur-xl active:scale-[0.99]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                    project.accent === 'crimson'
                      ? 'bg-[#EF4444]/15 text-[#EF4444]'
                      : 'bg-[#38BDF8]/15 text-[#38BDF8]'
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-bold text-white">{project.title}</p>
                  <p className="truncate font-mono text-[10px] text-slate-400">
                    {project.tags.slice(0, 3).join(' • ')}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
