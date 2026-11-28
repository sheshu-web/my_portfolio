import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Send, X } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'hello@sheshu3d.studio';

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none"
                >
                  Start a Project
                </h2>
                <p className="mt-2 text-sm sm:text-base font-light text-[#D7E2EA]/70">
                  Tell Sheshu about your idea, timeline, and goals.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="cursor-pointer rounded-full border border-[#D7E2EA]/25 p-2.5 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA]">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-wide text-[#D7E2EA]">
                  Message Sent
                </h3>
                <p className="text-sm sm:text-base font-light text-[#D7E2EA]/70 max-w-sm">
                  Thanks, {name}. Your inquiry about {selectedService} has been received — Sheshu will reply to {email} soon.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-2 cursor-pointer rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                    Name
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                    Email
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                    Discipline
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((service) => {
                      const active = selectedService === service.name;
                      return (
                        <button
                          key={service.number}
                          type="button"
                          onClick={() => setSelectedService(service.name)}
                          className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs uppercase tracking-wider font-medium transition-colors ${
                            active
                              ? 'bg-[#D7E2EA] text-[#0C0C0C]'
                              : 'bg-[#141414] text-[#D7E2EA]/75 border border-[#D7E2EA]/15 hover:border-[#D7E2EA]/40'
                          }`}
                        >
                          {service.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                  Project Brief
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share scope, visual direction, and target launch date..."
                    className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:border-[#D7E2EA] focus:outline-none resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#D7E2EA]/10">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#D7E2EA]" />
                        <span>Copied {CONTACT_EMAIL}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{CONTACT_EMAIL}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow:
                        '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                      outline: '2px solid #FFFFFF',
                      outlineOffset: '-3px',
                    }}
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
