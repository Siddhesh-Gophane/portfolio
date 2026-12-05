import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { resumeData } from '../../../data/resumeData';
import { useToast } from '../../ui/ToastProvider';

interface MobileProfileScreenProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const MobileProfileScreen: React.FC<MobileProfileScreenProps> = ({
  onOpenContact,
  onOpenResume,
}) => {
  const { copyToClipboard } = useToast();

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - resumeData.education.cgpaPercentage / 100);

  return (
    <div className="space-y-4">
      {/* Education Highlight Card with Animated Ring */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117]/85 p-5 backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#38BDF8] to-[#EF4444]" />

        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EF4444]">
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Education</span>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
              <defs>
                <linearGradient id="mobCgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
              />
              <motion.circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="url(#mobCgpaGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-lg font-bold text-white">
                {resumeData.education.cgpa}
              </span>
              <span className="font-mono text-[9px] text-slate-400">CGPA</span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base font-bold text-white">
              {resumeData.education.degree}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-[#38BDF8]">
              {resumeData.education.specialization}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
              {resumeData.education.institution}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
              <MapPin className="h-3 w-3 text-[#EF4444]" />
              {resumeData.education.location}
            </p>
          </div>
        </div>
      </div>

      {/* Native iOS/Android Style Grouped Actions */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117]/85 backdrop-blur-xl">
        <div className="border-b border-white/[0.06] px-4 py-2.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Direct Contact &amp; Resume
          </p>
        </div>

        <div className="divide-y divide-white/[0.06]">
          <div className="flex items-center justify-between gap-2 px-4 py-3.5">
            <a href={resumeData.personal.phoneHref} className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                <Phone className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Call Directly</p>
                <p className="truncate font-mono text-[11px] text-slate-400">
                  {resumeData.personal.phone}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => copyToClipboard(resumeData.personal.phone, 'Phone number')}
              aria-label="Copy phone number"
              className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-slate-300 active:scale-95"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => copyToClipboard(resumeData.personal.email, 'Email address')}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-white/[0.03]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EF4444]/15 text-[#EF4444]">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">Copy Email Address</p>
                <p className="truncate font-mono text-[11px] text-slate-400">
                  {resumeData.personal.email}
                </p>
              </div>
            </div>
            <Copy className="h-4 w-4 shrink-0 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-white/[0.03]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                <MessageSquare className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Send Quick Message</p>
                <p className="text-[11px] text-slate-400">Open interactive contact composer</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-white/[0.03]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                <Download className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Export ATS Resume</p>
                <p className="text-[11px] text-slate-400">Print / Save PDF or download .TXT</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
        </div>
      </div>

      <p className="pb-2 text-center font-mono text-[10px] text-slate-500">
        {resumeData.personal.shortName} • Mobile App Experience
      </p>
    </div>
  );
};
