import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Printer, X } from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { useToast } from './ToastProvider';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPlainTextResume(): string {
  const { personal, skillCategories, experience, projects, education } = resumeData;
  const lines: string[] = [
    personal.name,
    personal.headline,
    `${personal.location} | ${personal.phone} | ${personal.email}`,
    '',
    'PROFESSIONAL SUMMARY',
    '------------------------------------------------------------------------',
    personal.summary,
    '',
    'TECHNICAL SKILLS',
    '------------------------------------------------------------------------',
    ...skillCategories.map((cat) => `${cat.title}: ${cat.skills.join(', ')}`),
    '',
    'WORK EXPERIENCE',
    '------------------------------------------------------------------------',
    ...experience.flatMap((exp) => [
      `${exp.role} — ${exp.company}, ${exp.location} (${exp.period})`,
      ...exp.highlights.map((h) => `  • ${h.lead ? `${h.lead}: ` : ''}${h.text}`),
      '',
    ]),
    'KEY PROJECTS',
    '------------------------------------------------------------------------',
    ...projects.flatMap((proj) => [
      `${proj.title} (${proj.subtitle})`,
      `  Tech Stack: ${proj.tags.join(', ')}`,
      `  ${proj.description}`,
      '',
    ]),
    'EDUCATION',
    '------------------------------------------------------------------------',
    `${education.degree} – ${education.specialization}`,
    `${education.institution}, ${education.location}`,
    `CGPA: ${education.cgpa} / ${education.maxCgpa}`,
  ];
  return lines.join('\n');
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const { showToast } = useToast();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrintPdf = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 220);
  };

  const handleDownloadTxt = () => {
    const content = buildPlainTextResume();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Siddhesh_Shashikant_Gophane_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Resume downloaded', 'Siddhesh_Shashikant_Gophane_Resume.txt', 'cyan');
  };

  return (
    <>
      {/* Modal preview */}
      <AnimatePresence>
        {open && (
          <div
            className="no-print fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-[#05070A]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 56, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 56, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="safe-bottom relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-b-0 border-white/15 bg-[#0D1117]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:rounded-2xl sm:border-b"
            >
              <div className="flex justify-center pt-2.5 sm:hidden">
                <div className="h-1 w-10 rounded-full bg-white/20" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-lg bg-[#38BDF8]/15 p-2 text-[#38BDF8]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 id="resume-modal-title" className="font-display text-base font-bold text-white">
                      ATS-Ready Resume Export
                    </h3>
                    <p className="font-mono text-[11px] text-slate-400">
                      Save as clean PDF via Print or download plain-text summary
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                    .TXT
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-4 py-2 text-xs font-semibold text-[#05070A] shadow-[0_0_20px_-4px_rgba(56,189,248,0.65)] transition-all hover:brightness-110"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/10 p-2 text-slate-400 transition-colors hover:text-white"
                    aria-label="Close resume preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Preview paper */}
              <div className="overflow-y-auto p-6">
                <div className="rounded-xl border border-white/10 bg-[#05070A]/90 p-6 text-slate-200 sm:p-8">
                  <div className="border-b border-white/10 pb-4">
                    <h4 className="font-display text-xl font-bold tracking-tight text-white">
                      {resumeData.personal.name}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[#38BDF8]">{resumeData.personal.headline}</p>
                    <p className="mt-1.5 font-mono text-xs text-slate-400">
                      {resumeData.personal.location} &nbsp;|&nbsp; {resumeData.personal.phone} &nbsp;|&nbsp;{' '}
                      {resumeData.personal.email}
                    </p>
                  </div>

                  <div className="mt-4">
                    <h5 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                      Summary
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{resumeData.personal.summary}</p>
                  </div>

                  <div className="mt-5">
                    <h5 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                      Experience
                    </h5>
                    <div className="mt-2 space-y-3.5">
                      {resumeData.experience.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-white">
                              {exp.role}{' '}
                              <span className="font-normal text-slate-400">
                                — {exp.company}, {exp.location}
                              </span>
                            </p>
                            <span className="font-mono text-[11px] text-slate-400">{exp.period}</span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-300">
                            {exp.highlights.map((h, i) => (
                              <li key={i}>
                                {h.lead && <strong className="text-slate-100">{h.lead}: </strong>}
                                {h.text}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                      Technical Skills
                    </h5>
                    <div className="mt-2 space-y-1.5 text-xs text-slate-300">
                      {resumeData.skillCategories.map((cat) => (
                        <p key={cat.id}>
                          <strong className="text-slate-100">{cat.title}: </strong>
                          {cat.skills.join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                      Education
                    </h5>
                    <p className="mt-1.5 text-xs text-slate-200">
                      <strong>
                        {resumeData.education.degree} – {resumeData.education.specialization}
                      </strong>{' '}
                      | {resumeData.education.institution}, {resumeData.education.location} | CGPA:{' '}
                      <strong>
                        {resumeData.education.cgpa} / {resumeData.education.maxCgpa}
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Dedicated clean white printable resume layout shown ONLY during window.print() */}
      <div className="print-only bg-white p-2 text-slate-900">
        <div className="border-b-2 border-slate-900 pb-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">{resumeData.personal.name}</h1>
          <p className="text-sm font-semibold text-slate-700">{resumeData.personal.headline}</p>
          <p className="mt-1 text-xs text-slate-600">
            {resumeData.personal.location} | {resumeData.personal.phone} | {resumeData.personal.email}
          </p>
        </div>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Professional Summary
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-800">{resumeData.personal.summary}</p>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Technical Skills
          </h2>
          <div className="mt-1.5 space-y-1 text-xs text-slate-800">
            {resumeData.skillCategories.map((cat) => (
              <p key={cat.id}>
                <strong>{cat.title}: </strong>
                {cat.skills.join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Work Experience
          </h2>
          <div className="mt-2 space-y-3">
            {resumeData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <p className="text-xs font-bold text-slate-950">
                    {exp.role} — {exp.company}, {exp.location}
                  </p>
                  <span className="text-[11px] font-medium text-slate-600">{exp.period}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-800">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>
                      {h.lead && <strong>{h.lead}: </strong>}
                      {h.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Key Projects
          </h2>
          <div className="mt-2 space-y-2">
            {resumeData.projects.map((p) => (
              <div key={p.id}>
                <p className="text-xs font-bold text-slate-950">
                  {p.title} ({p.subtitle}) — <span className="font-normal text-slate-600">{p.tags.join(', ')}</span>
                </p>
                <p className="text-xs text-slate-800">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Education
          </h2>
          <p className="mt-1.5 text-xs text-slate-800">
            <strong>
              {resumeData.education.degree} – {resumeData.education.specialization}
            </strong>
            , {resumeData.education.institution}, {resumeData.education.location} —{' '}
            <strong>
              CGPA: {resumeData.education.cgpa} / {resumeData.education.maxCgpa}
            </strong>
          </p>
        </section>
      </div>
    </>
  );
};
