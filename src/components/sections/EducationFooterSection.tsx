import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Award,
  Check,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { TiltCard } from '../ui/TiltCard';
import { useToast } from '../ui/ToastProvider';

interface EducationFooterSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const EducationFooterSection: React.FC<EducationFooterSectionProps> = ({
  onNavigate,
  onOpenResume,
  onOpenContact,
}) => {
  const { copyToClipboard } = useToast();
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, label: string, key: 'email' | 'phone') => {
    await copyToClipboard(value, label);
    setCopied(key);
    window.setTimeout(() => setCopied(null), 1800);
  };

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - resumeData.education.cgpaPercentage / 100);

  return (
    <>
      {/* Education Section */}
      <section id="education" className="relative px-4 py-24 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#EF4444]">
              <GraduationCap className="h-3.5 w-3.5" />
              Academic Foundation
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineering <span className="text-gradient-accent">Education</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-10"
          >
            <TiltCard accent="cyan" maxTilt={3.5} className="p-6 sm:p-9">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#38BDF8]">
                    <Award className="h-3.5 w-3.5" />
                    Undergraduate Engineering Degree
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {resumeData.education.degree}
                  </h3>
                  <p className="mt-1.5 font-display text-lg font-medium text-[#38BDF8]">
                    {resumeData.education.specialization}
                  </p>

                  <p className="mt-4 text-sm font-medium text-slate-200 sm:text-base">
                    {resumeData.education.institution}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 text-[#EF4444]" />
                    {resumeData.education.location}
                  </p>
                </div>

                {/* Radial CGPA Gauge */}
                <div className="flex shrink-0 items-center gap-5 self-stretch rounded-2xl border border-white/[0.08] bg-[#05070A]/75 px-6 py-5 md:self-auto">
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#38BDF8" />
                          <stop offset="100%" stopColor="#EF4444" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="7"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="url(#cgpaGrad)"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: 'easeOut' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-display text-2xl font-bold text-white">
                        {resumeData.education.cgpa}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        / {resumeData.education.maxCgpa}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                      Academic Score
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      CGPA: {resumeData.education.cgpa} / {resumeData.education.maxCgpa}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">First Class with Distinction</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/[0.08] bg-[#05070A]/90 px-4 py-14 backdrop-blur-xl sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Pitch */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-xl border border-[#38BDF8]/40 bg-[#0D1117] p-[1.5px] shadow-[0_0_18px_-6px_rgba(56,189,248,0.6)]">
                  <img
                    src={resumeData.personal.photo}
                    alt={resumeData.personal.shortName}
                    className="h-full w-full rounded-[10px] object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-white">
                    {resumeData.personal.shortName}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    Frontend / React.js Developer
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Engineering resilient React, TypeScript, and hybrid mobile applications for high-impact
                enterprise and GovTech workflows.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-4 py-2 text-xs font-bold text-[#05070A] shadow-[0_0_20px_-6px_rgba(56,189,248,0.7)] transition-all hover:brightness-110"
                >
                  Get in Touch
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D1117] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                >
                  <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Resume
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-2.5">
                {resumeData.navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      className="text-sm text-slate-400 transition-colors hover:text-[#38BDF8]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Copyable Contact */}
            <div className="md:col-span-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-300">
                Direct Contact
              </h4>
              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopy(resumeData.personal.email, 'Email address', 'email')}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D1117]/80 px-3.5 py-2.5 text-left transition-colors hover:border-[#38BDF8]/45"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span className="truncate font-mono text-xs text-slate-200">
                      {resumeData.personal.email}
                    </span>
                  </span>
                  {copied === 'email' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-[#38BDF8]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(resumeData.personal.phone, 'Phone number', 'phone')}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0D1117]/80 px-3.5 py-2.5 text-left transition-colors hover:border-[#EF4444]/45"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#EF4444]" />
                    <span className="truncate font-mono text-xs text-slate-200">
                      {resumeData.personal.phone}
                    </span>
                  </span>
                  {copied === 'phone' ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#EF4444]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-[#EF4444]" />
                  )}
                </button>

                <p className="flex items-center gap-2 px-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {resumeData.personal.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
            <p className="font-mono text-xs text-slate-500">
              &copy; {new Date().getFullYear()} {resumeData.personal.name}. Crafted with React, TypeScript &amp;
              Three.js.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D1117] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#38BDF8]" />
              Back to Top
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
