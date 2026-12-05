import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone, Send, Sparkles, X } from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import { useToast } from './ToastProvider';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const { copyToClipboard, showToast } = useToast();
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopy = async (value: string, label: string, field: 'email' | 'phone') => {
    await copyToClipboard(value, label);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Recruiter / Collaborator'}`
    );
    const body = encodeURIComponent(
      `Hi Siddhesh,\n\n${message.trim() || 'I would love to connect regarding an opportunity.'}\n\nBest regards,\n${name.trim() || 'Name'}${senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ''}`
    );
    window.location.href = `mailto:${resumeData.personal.email}?subject=${subject}&body=${body}`;
    showToast('Opening your mail client', `Composing message to ${resumeData.personal.email}`, 'cyan');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#05070A]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="safe-bottom relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-b-0 border-white/15 bg-[#0D1117]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:rounded-2xl sm:border-b"
          >
            {/* Mobile native sheet drag handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <div className="h-1 w-10 rounded-full bg-white/20" />
            </div>
            {/* Top gradient hairline */}
            <div className="mt-2.5 h-1 w-full bg-gradient-to-r from-[#38BDF8] via-indigo-400 to-[#EF4444] sm:mt-0" />

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="mt-1 hidden h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#38BDF8]/40 bg-[#05070A] p-[1.5px] sm:block">
                    <img
                      src={resumeData.personal.photo}
                      alt={resumeData.personal.shortName}
                      className="h-full w-full rounded-[10px] object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                      <Sparkles className="h-3 w-3" />
                      Direct Channel
                    </span>
                    <h3
                      id="contact-modal-title"
                      className="mt-2 font-display text-2xl font-bold text-white"
                    >
                      Let&apos;s Build Something Impactful
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Reach out directly via email or phone, or compose a quick note below.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-slate-400 transition-colors hover:border-white/20 hover:text-white"
                  aria-label="Close contact dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Direct quick-copy cards */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleCopy(resumeData.personal.email, 'Email', 'email')}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#05070A]/70 px-3.5 py-3 text-left transition-all hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="rounded-lg bg-[#38BDF8]/15 p-2 text-[#38BDF8]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Email</p>
                      <p className="truncate text-xs font-medium text-slate-100">{resumeData.personal.email}</p>
                    </div>
                  </div>
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#38BDF8]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(resumeData.personal.phone, 'Phone number', 'phone')}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#05070A]/70 px-3.5 py-3 text-left transition-all hover:border-[#EF4444]/40 hover:bg-[#EF4444]/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="rounded-lg bg-[#EF4444]/15 p-2 text-[#EF4444]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Phone</p>
                      <p className="truncate text-xs font-medium text-slate-100">{resumeData.personal.phone}</p>
                    </div>
                  </div>
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 shrink-0 text-[#EF4444]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#EF4444]" />
                  )}
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{resumeData.personal.location}</span>
              </div>

              {/* Mailto Composer Form */}
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 border-t border-white/[0.08] pt-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      className="w-full rounded-xl border border-white/10 bg-[#05070A]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#05070A]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or collaboration..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#05070A]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#38BDF8]/60 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-5 py-2.5 text-sm font-semibold text-[#05070A] shadow-[0_0_24px_-4px_rgba(56,189,248,0.65)] transition-all hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email Client
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
