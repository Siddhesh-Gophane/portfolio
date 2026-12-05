import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CloudSun, FolderGit2, Layers, ShoppingCart, Truck, Users } from 'lucide-react';
import { resumeData, type ProjectItem } from '../../data/resumeData';
import { cn } from '../../utils/cn';
import { TiltCard } from '../ui/TiltCard';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const projectIcons: Record<string, React.FC<{ className?: string }>> = {
  'pds-logistics': Truck,
  'employee-management': Users,
  'ecommerce-web-app': ShoppingCart,
  'weather-forecast-app': CloudSun,
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
              <FolderGit2 className="h-3.5 w-3.5" />
              Selected Engineering Work
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Featured <span className="text-gradient-accent">Projects Showcase</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              Enterprise logistics platforms, full-stack PostgreSQL CRUD systems, and dynamic real-time React
              dashboards. Click any card to inspect architecture &amp; implementation details.
            </p>
          </div>
          <p className="font-mono text-xs text-slate-400">
            Hover to tilt in 3D &nbsp;•&nbsp; Click for deep dive
          </p>
        </motion.div>

        {/* 3D Tilt Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {resumeData.projects.map((project, idx) => {
            const Icon = projectIcons[project.id] || Layers;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard
                  accent={project.accent}
                  maxTilt={6}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`Inspect details for ${project.title}`}
                  className="flex h-full cursor-pointer flex-col p-6 sm:p-7 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/60"
                >
                  <div className="flex h-full flex-col">
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105',
                            project.accent === 'crimson'
                              ? 'border-[#EF4444]/35 bg-[#EF4444]/12 text-[#EF4444]'
                              : 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]'
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span
                            className={cn(
                              'font-mono text-[10px] font-semibold uppercase tracking-widest',
                              project.accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#38BDF8]'
                            )}
                          >
                            {project.subtitle}
                          </span>
                          <p className="text-xs text-slate-400">{project.category}</p>
                        </div>
                      </div>

                      {project.featured && (
                        <span className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                          Flagship
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-[#38BDF8] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Mini Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {project.impactMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/[0.06] bg-[#05070A]/70 px-2.5 py-2"
                        >
                          <p className="truncate font-mono text-[9px] uppercase tracking-wider text-slate-500">
                            {m.label}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[11px] font-semibold text-slate-200">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <span className="font-mono text-xs font-medium text-slate-300 transition-colors group-hover:text-white">
                        Inspect Architecture
                      </span>
                      <span
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#05070A]/80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                          project.accent === 'crimson'
                            ? 'text-[#EF4444] group-hover:border-[#EF4444]/60'
                            : 'text-[#38BDF8] group-hover:border-[#38BDF8]/60'
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
