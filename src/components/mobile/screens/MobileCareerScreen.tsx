import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Calendar, ChevronRight, MapPin } from 'lucide-react';
import { resumeData } from '../../../data/resumeData';
import { cn } from '../../../utils/cn';

const shortRoleLabels = ['Associate Dev', 'UI & Frontend', 'Intern'];

export const MobileCareerScreen: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeExp = resumeData.experience[activeIdx];

  return (
    <div className="space-y-4">
      {/* Native Segmented Control Role Switcher */}
      <div className="rounded-2xl border border-white/10 bg-[#0D1117]/85 p-1.5 backdrop-blur-xl">
        <div className="grid grid-cols-3 gap-1">
          {resumeData.experience.map((exp, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  'relative rounded-xl px-2 py-2.5 text-center font-mono text-[11px] font-semibold transition-colors',
                  active ? 'text-white' : 'text-slate-400'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="mobileCareerPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className={cn(
                      'absolute inset-0 rounded-xl border',
                      exp.accent === 'crimson'
                        ? 'border-[#EF4444]/50 bg-[#EF4444]/20'
                        : 'border-[#38BDF8]/50 bg-[#38BDF8]/20'
                    )}
                  />
                )}
                <span className="relative z-10 block truncate">{shortRoleLabels[idx] || exp.role}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Career Progression Bar */}
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          Milestone {activeIdx + 1} of {resumeData.experience.length}
        </span>
        <div className="flex gap-1.5">
          {resumeData.experience.map((exp, idx) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Select role ${exp.role}`}
              className={cn(
                'h-1.5 rounded-full transition-all',
                idx === activeIdx ? 'w-7 bg-[#38BDF8]' : 'w-2 bg-white/15'
              )}
            />
          ))}
        </div>
      </div>

      {/* Active Role Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeExp.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.22 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117]/85 p-5 backdrop-blur-xl"
        >
          <div
            className={cn(
              'absolute inset-x-0 top-0 h-1',
              activeExp.accent === 'crimson'
                ? 'bg-gradient-to-r from-[#EF4444] via-rose-400 to-[#38BDF8]'
                : 'bg-gradient-to-r from-[#38BDF8] via-indigo-400 to-[#EF4444]'
            )}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#05070A]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200">
              <Calendar
                className={cn(
                  'h-3 w-3',
                  activeExp.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                )}
              />
              {activeExp.period}
            </span>
            {activeExp.current && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
                CURRENT
              </span>
            )}
          </div>

          <h2 className="mt-3.5 font-display text-xl font-bold text-white">{activeExp.role}</h2>

          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Building2 className="h-3.5 w-3.5 text-[#38BDF8]" />
              {activeExp.company}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <MapPin className="h-3 w-3 text-[#EF4444]" />
              {activeExp.location}
            </span>
          </div>

          {/* Impact Cards */}
          <ul className="mt-4 space-y-2.5">
            {activeExp.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-[#05070A]/65 p-3 text-xs leading-relaxed text-slate-300"
              >
                <ChevronRight
                  className={cn(
                    'mt-0.5 h-3.5 w-3.5 shrink-0',
                    activeExp.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                  )}
                />
                <span>
                  {item.lead && <strong className="font-semibold text-white">{item.lead}: </strong>}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Tech Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3.5">
            {activeExp.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
