import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { cn } from '../../utils/cn';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6',
          scrolled
            ? 'glass-nav shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'border border-white/[0.06] bg-[#05070A]/45 backdrop-blur-md'
        )}
      >
        {/* Brand monogram */}
        <button
          type="button"
          onClick={() => handleLinkClick('about')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#38BDF8]/45 bg-[#0D1117] p-[1.5px] shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={resumeData.personal.photo}
              alt={resumeData.personal.shortName}
              className="h-full w-full rounded-[10px] object-cover object-top"
            />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#05070A] bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-tight text-white">
              Siddhesh <span className="text-slate-400">Gophane</span>
            </p>
            <p className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]/90">
              <Terminal className="h-2.5 w-2.5" />
              React.js Engineer
            </p>
          </div>
        </button>

        {/* Desktop nav items */}
        <div className="hidden items-center gap-1 md:flex">
          {resumeData.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={cn(
                  'relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-[#38BDF8]/40 bg-gradient-to-r from-[#38BDF8]/15 via-[#38BDF8]/10 to-[#EF4444]/15 px-3.5 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-[#38BDF8]/80 hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.55)] sm:px-4 sm:text-sm"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8] transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0D1117]/80 text-slate-200 transition-colors hover:border-white/25 hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-nav mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {resumeData.navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors',
                      isActive
                        ? 'border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
