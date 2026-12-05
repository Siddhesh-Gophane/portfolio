import React, { useMemo, useState } from 'react';
import { Code2, Database, Search, ShieldCheck, Smartphone, Sparkles, Wrench, X } from 'lucide-react';
import { resumeData } from '../../../data/resumeData';
import { cn } from '../../../utils/cn';

const icons: Record<string, React.FC<{ className?: string }>> = {
  frontend: Code2,
  'mobile-build': Smartphone,
  'backend-db': Database,
  'data-forms': ShieldCheck,
  'testing-workflow': Wrench,
  'ai-tools': Sparkles,
};

export const MobileSkillsScreen: React.FC = () => {
  const [selected, setSelected] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resumeData.skillCategories
      .filter((cat) => selected === 'all' || cat.id === selected)
      .map((cat) => {
        if (!q) return cat;
        if (cat.title.toLowerCase().includes(q)) return cat;
        return { ...cat, skills: cat.skills.filter((s) => s.toLowerCase().includes(q)) };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [selected, query]);

  return (
    <div className="space-y-4">
      {/* Native Search Input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search React, Zod, Capacitor..."
          aria-label="Search skills"
          className="w-full rounded-2xl border border-white/10 bg-[#0D1117]/85 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-500 backdrop-blur-xl focus:border-[#38BDF8]/60 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Horizontally Scrollable App Filter Chips */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <button
          type="button"
          onClick={() => setSelected('all')}
          className={cn(
            'shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-all active:scale-95',
            selected === 'all'
              ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-white shadow-[0_0_16px_-4px_rgba(56,189,248,0.7)]'
              : 'border-white/10 bg-[#0D1117]/80 text-slate-400'
          )}
        >
          All ({resumeData.skillCategories.length})
        </button>
        {resumeData.skillCategories.map((cat) => {
          const isActive = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-all active:scale-95',
                isActive
                  ? cat.accent === 'crimson'
                    ? 'border-[#EF4444] bg-[#EF4444]/20 text-white'
                    : 'border-[#38BDF8] bg-[#38BDF8]/20 text-white'
                  : 'border-white/10 bg-[#0D1117]/80 text-slate-400'
              )}
            >
              {cat.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Stacked Mobile Skill Cards */}
      <div className="space-y-3">
        {filtered.map((category) => {
          const Icon = icons[category.id] || Code2;
          return (
            <div
              key={category.id}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1117]/82 p-4 backdrop-blur-xl"
            >
              <div
                className={cn(
                  'absolute inset-x-0 top-0 h-[2px]',
                  category.accent === 'crimson'
                    ? 'bg-gradient-to-r from-[#EF4444] to-transparent'
                    : 'bg-gradient-to-r from-[#38BDF8] to-transparent'
                )}
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-xl border',
                      category.accent === 'crimson'
                        ? 'border-[#EF4444]/30 bg-[#EF4444]/15 text-[#EF4444]'
                        : 'border-[#38BDF8]/30 bg-[#38BDF8]/15 text-[#38BDF8]'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-white">{category.title}</h2>
                    <p className="font-mono text-[10px] text-slate-400">
                      {category.skills.length} skills
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-[#05070A]/80 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#0D1117]/80 p-6 text-center">
            <p className="text-xs text-slate-300">No skills matched &ldquo;{query}&rdquo;</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelected('all');
              }}
              className="mt-3 rounded-xl bg-[#38BDF8]/15 px-3.5 py-1.5 font-mono text-xs text-[#38BDF8]"
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
