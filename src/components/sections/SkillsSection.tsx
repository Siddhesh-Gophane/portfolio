import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { resumeData, type SkillCategory } from '../../data/resumeData';
import { cn } from '../../utils/cn';
import { TiltCard } from '../ui/TiltCard';

const categoryIcons: Record<string, React.FC<{ className?: string }>> = {
  frontend: Code2,
  'mobile-build': Smartphone,
  'backend-db': Database,
  'data-forms': ShieldCheck,
  'testing-workflow': Wrench,
  'ai-tools': Sparkles,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo<SkillCategory[]>(() => {
    const query = searchQuery.trim().toLowerCase();
    return resumeData.skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        if (!query) return cat;
        const matchesCategory =
          cat.title.toLowerCase().includes(query) || cat.description.toLowerCase().includes(query);
        const matchingSkills = cat.skills.filter((s) => s.toLowerCase().includes(query));
        if (matchesCategory) return cat;
        return { ...cat, skills: matchingSkills };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(
    () => resumeData.skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#38BDF8]">
              <Cpu className="h-3.5 w-3.5" />
              Technical Skills Matrix
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Production Stack &amp; <span className="text-gradient-accent">Engineering Arsenal</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
              {totalSkillsCount}+ battle-tested technologies spanning modern React architecture, hybrid Capacitor
              mobile apps, RBAC enterprise validation, and full-stack Node.js + PostgreSQL delivery.
            </p>
          </div>

          {/* Search Filter */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g. TypeScript, Zod)..."
              aria-label="Filter technical skills"
              className="w-full rounded-xl border border-white/10 bg-[#0D1117]/85 py-2.5 pl-10 pr-9 text-sm text-white placeholder-slate-500 backdrop-blur-xl transition-colors focus:border-[#38BDF8]/60 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-white"
                aria-label="Clear skill filter"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all duration-200',
              selectedCategory === 'all'
                ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-white shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)]'
                : 'border-white/[0.08] bg-[#0D1117]/75 text-slate-400 hover:border-white/20 hover:text-slate-100'
            )}
          >
            All Systems ({resumeData.skillCategories.length})
          </button>

          {resumeData.skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  'rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all duration-200',
                  active
                    ? cat.accent === 'crimson'
                      ? 'border-[#EF4444]/60 bg-[#EF4444]/15 text-white shadow-[0_0_20px_-6px_rgba(239,68,68,0.65)]'
                      : 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-white shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)]'
                    : 'border-white/[0.08] bg-[#0D1117]/75 text-slate-400 hover:border-white/20 hover:text-slate-100'
                )}
              >
                {cat.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Bento Matrix Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              const Icon = categoryIcons[category.id] || Code2;
              const isWide = selectedCategory === 'all' && category.span === 'wide';
              const colSpanClass =
                selectedCategory !== 'all'
                  ? 'lg:col-span-12'
                  : isWide
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5';

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={colSpanClass}
                >
                  <TiltCard accent={category.accent} maxTilt={4.5} className="h-full p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-11 w-11 items-center justify-center rounded-xl border',
                            category.accent === 'crimson'
                              ? 'border-[#EF4444]/35 bg-[#EF4444]/12 text-[#EF4444]'
                              : 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]'
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                          <p className="font-mono text-[11px] text-slate-400">
                            {category.skills.length} Technologies
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          category.accent === 'crimson'
                            ? 'bg-[#EF4444] shadow-[0_0_10px_#EF4444]'
                            : 'bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]'
                        )}
                      />
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {category.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className={cn(
                            'rounded-lg border border-white/[0.08] bg-[#05070A]/75 px-3 py-1.5 font-mono text-xs text-slate-200 transition-all duration-200',
                            category.accent === 'crimson'
                              ? 'hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 hover:text-white'
                              : 'hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-white'
                          )}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredCategories.length === 0 && (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1117]/80 p-8 text-center">
            <p className="text-sm text-slate-300">
              No skills matched <span className="font-mono text-[#38BDF8]">&ldquo;{searchQuery}&rdquo;</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-1.5 font-mono text-xs text-[#38BDF8] hover:bg-[#38BDF8]/20"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
