import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { useToast } from '../ui/ToastProvider';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreProjects, onOpenContact }) => {
  const { copyToClipboard } = useToast();
  const [copiedItem, setCopiedItem] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, label: string, key: 'phone' | 'email') => {
    await copyToClipboard(value, label);
    setCopiedItem(key);
    window.setTimeout(() => setCopiedItem(null), 1800);
  };

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Primary Hero Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            {/* Live status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0D1117]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-slate-200">
                {resumeData.personal.availability}
              </span>
            </div>

            {/* Name */}
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              <span className="text-gradient-cyber">{resumeData.personal.name}</span>
            </h1>

            {/* Headline */}
            <p className="mt-4 flex flex-wrap items-center gap-2 font-display text-lg font-semibold text-slate-200 sm:text-xl md:text-2xl">
              <Sparkles className="h-5 w-5 shrink-0 text-[#38BDF8]" />
              <span>{resumeData.personal.headline}</span>
            </p>

            {/* Location & Contact Badges with One-Click Copy */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0D1117]/80 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-md sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-[#EF4444]" />
                <span>{resumeData.personal.location}</span>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(resumeData.personal.phone, 'Phone number', 'phone')}
                className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0D1117]/80 px-3.5 py-2 font-mono text-xs text-slate-200 backdrop-blur-md transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-white sm:text-sm"
                title="Click to copy phone number"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{resumeData.personal.phone}</span>
                {copiedItem === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                ) : (
                  <Copy className="h-3 w-3 text-slate-500 transition-colors group-hover:text-[#38BDF8]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(resumeData.personal.email, 'Email address', 'email')}
                className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0D1117]/80 px-3.5 py-2 font-mono text-xs text-slate-200 backdrop-blur-md transition-all hover:border-[#EF4444]/50 hover:bg-[#EF4444]/10 hover:text-white sm:text-sm"
                title="Click to copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-[#EF4444]" />
                <span className="truncate">{resumeData.personal.email}</span>
                {copiedItem === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#EF4444]" />
                ) : (
                  <Copy className="h-3 w-3 text-slate-500 transition-colors group-hover:text-[#EF4444]" />
                )}
              </button>
            </div>

            {/* Glassmorphic Summary Container */}
            <div className="glass-card relative mt-7 overflow-hidden rounded-2xl p-5 sm:p-6">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#38BDF8] via-indigo-400 to-[#EF4444]" />
              <p className="pl-2 text-sm leading-relaxed text-slate-300 sm:text-[15.5px]">
                {resumeData.personal.summary}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProjects}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-6 py-3.5 text-sm font-bold text-[#05070A] shadow-[0_0_32px_-6px_rgba(56,189,248,0.75)] transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#0D1117]/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-[#EF4444]/60 hover:bg-[#EF4444]/10 hover:shadow-[0_0_28px_-8px_rgba(239,68,68,0.55)]"
              >
                <MessageSquare className="h-4 w-4 text-[#EF4444]" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {resumeData.personal.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + idx * 0.08, duration: 0.45 }}
                  className="rounded-xl border border-white/[0.08] bg-[#0D1117]/70 px-4 py-3 backdrop-blur-md"
                >
                  <p
                    className={
                      idx % 2 === 0
                        ? 'font-display text-lg font-bold text-[#38BDF8] sm:text-xl'
                        : 'font-display text-lg font-bold text-[#EF4444] sm:text-xl'
                    }
                  >
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column deliberately kept open to showcase the interactive 3D Holographic Code Core */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-end lg:self-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0D1117]/60 px-4 py-3 backdrop-blur-md"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                <span>INTERACTIVE 3D CORE</span>
              </div>
              <p className="mt-1 font-mono text-[10px] text-slate-400">
                Move cursor &amp; scroll to orbit &amp; shift lighting
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-[#38BDF8]"
          >
            <span>Scroll to explore</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0D1117]/70 transition-all group-hover:border-[#38BDF8]/50 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.4)]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
