import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Cpu, Layers, ShieldCheck, X } from 'lucide-react';
import type { ProjectItem } from '../../data/resumeData';
import { cn } from '../../utils/cn';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onContact: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onContact }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#05070A]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 56, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 56, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="safe-bottom relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-b-0 border-white/15 bg-[#0D1117]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:rounded-2xl sm:border-b"
          >
            {/* Mobile native sheet drag handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <div className="h-1 w-10 rounded-full bg-white/20" />
            </div>
            <div
              className={cn(
                'mt-2.5 h-1 w-full sm:mt-0',
                project.accent === 'crimson'
                  ? 'bg-gradient-to-r from-[#EF4444] via-rose-400 to-[#38BDF8]'
                  : 'bg-gradient-to-r from-[#38BDF8] via-sky-300 to-[#EF4444]'
              )}
            />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider',
                        project.accent === 'crimson'
                          ? 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#EF4444]'
                          : 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
                      )}
                    >
                      <Layers className="h-3 w-3" />
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{project.subtitle}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              {/* Key metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {project.impactMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-[#05070A]/75 px-3.5 py-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {metric.label}
                    </p>
                    <p
                      className={cn(
                        'mt-1 font-display text-sm font-bold sm:text-base',
                        project.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                      )}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Architectural breakdown */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-[#38BDF8]" />
                  Engineering & Architecture Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0',
                          project.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                        )}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-300">
                  <Cpu className="h-4 w-4 text-[#EF4444]" />
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-[#05070A]/80 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onContact();
                  }}
                  className="rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2 text-sm font-semibold text-[#05070A] shadow-[0_0_24px_-6px_rgba(56,189,248,0.7)] transition-all hover:brightness-110"
                >
                  Discuss Similar Project
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
