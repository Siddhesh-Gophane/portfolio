import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Building2, Calendar, ChevronRight, MapPin } from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { cn } from '../../utils/cn';
import { TiltCard } from '../ui/TiltCard';

export const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#EF4444]">
            <Briefcase className="h-3.5 w-3.5" />
            Career Progression
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Professional <span className="text-gradient-accent">Experience Timeline</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            From crafting 200+ responsive UI templates as an intern to architecting mission-critical enterprise
            GovTech &amp; hybrid mobile logistics systems at Shaurya Technosoft.
          </p>
        </motion.div>

        {/* Interactive Vertical 3D-Glow Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Background track spine */}
          <div className="absolute bottom-4 left-4 top-4 w-[2px] bg-white/[0.08] md:left-7" />

          {/* Animated glowing laser beam spine */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-4 top-4 w-[2px] bg-gradient-to-b from-[#38BDF8] via-indigo-400 to-[#EF4444] shadow-[0_0_16px_rgba(56,189,248,0.85)] md:left-7"
          />

          <div className="space-y-10">
            {resumeData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Glowing 3D Orbital Timeline Node */}
                <div className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center md:left-3">
                  <span
                    className={cn(
                      'absolute h-8 w-8 rounded-full opacity-25 blur-sm',
                      exp.accent === 'crimson' ? 'bg-[#EF4444]' : 'bg-[#38BDF8]'
                    )}
                  />
                  <span
                    className={cn(
                      'relative flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#05070A]',
                      exp.accent === 'crimson'
                        ? 'border-[#EF4444] shadow-[0_0_14px_#EF4444]'
                        : 'border-[#38BDF8] shadow-[0_0_14px_#38BDF8]'
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        exp.accent === 'crimson' ? 'bg-[#EF4444]' : 'bg-[#38BDF8]',
                        exp.current && 'animate-pulse'
                      )}
                    />
                  </span>
                </div>

                {/* Experience 3D Tilt Card */}
                <TiltCard accent={exp.accent} maxTilt={3.5} className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                          <Building2
                            className={cn(
                              'h-4 w-4',
                              exp.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                            )}
                          />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/10 bg-[#05070A]/80 px-3.5 py-2 font-mono text-xs text-slate-200">
                      <Calendar
                        className={cn(
                          'h-3.5 w-3.5',
                          exp.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                        )}
                      />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="mt-5 space-y-3">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                        <ChevronRight
                          className={cn(
                            'mt-1 h-4 w-4 shrink-0',
                            exp.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                          )}
                        />
                        <span>
                          {item.lead && (
                            <strong className="font-semibold text-white">{item.lead}: </strong>
                          )}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-[#05070A]/75 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
