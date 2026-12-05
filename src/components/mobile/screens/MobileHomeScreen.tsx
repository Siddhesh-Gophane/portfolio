import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  Download,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
} from 'lucide-react';
import { resumeData } from '../../../data/resumeData';
import { useToast } from '../../ui/ToastProvider';
import type { MobileTabId } from '../MobileAppShell';

interface MobileHomeScreenProps {
  onSwitchTab: (tab: MobileTabId) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const MobileHomeScreen: React.FC<MobileHomeScreenProps> = ({
  onSwitchTab,
  onOpenContact,
  onOpenResume,
}) => {
  const { copyToClipboard } = useToast();
  const [summaryExpanded, setSummaryExpanded] = useState(false);

  return (
    <div className="space-y-4">
      {/* Holographic Mobile Hero Profile Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117]/82 p-5 text-center shadow-[0_16px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        {/* Ambient cyan/crimson top glow */}
        <div className="pointer-events-none absolute -top-16 left-1/2 h-36 w-56 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#38BDF8]/30 to-[#EF4444]/25 blur-3xl" />

        {/* Portrait Avatar with Holographic Dual Ring */}
        <div className="relative mx-auto w-fit">
          <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-[#38BDF8] via-indigo-400 to-[#EF4444] p-[3px] shadow-[0_0_36px_-6px_rgba(56,189,248,0.75)]">
            <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#05070A] bg-[#05070A]">
              <img
                src={resumeData.personal.photo}
                alt={resumeData.personal.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
          <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#05070A] bg-[#0D1117]">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          </span>
        </div>

        {/* Availability Chip */}
        <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
          <Sparkles className="h-3 w-3" />
          <span>Open to Opportunities</span>
        </div>

        {/* Name & Headline */}
        <h1 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white">
          <span className="text-gradient-cyber">{resumeData.personal.name}</span>
        </h1>
        <p className="mt-1.5 text-xs font-medium text-slate-300">{resumeData.personal.headline}</p>

        <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <MapPin className="h-3.5 w-3.5 text-[#EF4444]" />
          <span>{resumeData.personal.location}</span>
        </div>

        {/* Native 4-Action Quick Dock */}
        <div className="mt-5 grid grid-cols-4 gap-2">
          <a
            href={resumeData.personal.phoneHref}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#05070A]/75 py-3 text-slate-200 transition-transform active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
              <Phone className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-medium">Call</span>
          </a>

          <button
            type="button"
            onClick={() => copyToClipboard(resumeData.personal.email, 'Email address')}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#05070A]/75 py-3 text-slate-200 transition-transform active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EF4444]/15 text-[#EF4444]">
              <Mail className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-medium">Email</span>
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#05070A]/75 py-3 text-slate-200 transition-transform active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
              <MessageSquare className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-medium">Message</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-b from-[#38BDF8]/15 to-[#05070A]/80 py-3 text-white transition-transform active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8] text-[#05070A]">
              <Download className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-semibold">Resume</span>
          </button>
        </div>
      </div>

      {/* Horizontal Swipeable Metrics Strip */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 py-0.5">
        {resumeData.personal.stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * idx }}
            className="min-w-[132px] snap-start rounded-2xl border border-white/[0.08] bg-[#0D1117]/80 px-4 py-3 backdrop-blur-xl"
          >
            <p
              className={
                idx % 2 === 0
                  ? 'font-display text-lg font-bold text-[#38BDF8]'
                  : 'font-display text-lg font-bold text-[#EF4444]'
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

      {/* About Bio Card */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1117]/80 p-4 backdrop-blur-xl">
        <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#38BDF8] to-[#EF4444]" />
        <div className="pl-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#38BDF8]">
              Professional Summary
            </span>
            <button
              type="button"
              onClick={() => setSummaryExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 active:text-white"
            >
              {summaryExpanded ? (
                <>
                  Less <ChevronUp className="h-3 w-3" />
                </>
              ) : (
                <>
                  More <ChevronDown className="h-3 w-3" />
                </>
              )}
            </button>
          </div>
          <p
            className={
              summaryExpanded
                ? 'mt-2 text-xs leading-relaxed text-slate-300'
                : 'mt-2 line-clamp-4 text-xs leading-relaxed text-slate-300'
            }
          >
            {resumeData.personal.summary}
          </p>
        </div>
      </div>

      {/* App Shortcut Launch Cards */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSwitchTab('work')}
          className="group flex flex-col justify-between rounded-2xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#38BDF8]/12 via-[#0D1117]/90 to-[#0D1117]/90 p-4 text-left backdrop-blur-xl transition-transform active:scale-[0.97]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
              <Layers className="h-4 w-4" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
          </div>
          <div className="mt-4">
            <p className="font-display text-sm font-bold text-white">Projects</p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-400">
              {resumeData.projects.length} Featured Builds
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSwitchTab('skills')}
          className="group flex flex-col justify-between rounded-2xl border border-[#EF4444]/25 bg-gradient-to-br from-[#EF4444]/12 via-[#0D1117]/90 to-[#0D1117]/90 p-4 text-left backdrop-blur-xl transition-transform active:scale-[0.97]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EF4444]/15 text-[#EF4444]">
              <Cpu className="h-4 w-4" />
            </span>
            <ArrowRight className="h-4 w-4 text-[#EF4444]" />
          </div>
          <div className="mt-4">
            <p className="font-display text-sm font-bold text-white">Tech Stack</p>
            <p className="mt-0.5 font-mono text-[10px] text-slate-400">
              {resumeData.skillCategories.length} Core Domains
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
