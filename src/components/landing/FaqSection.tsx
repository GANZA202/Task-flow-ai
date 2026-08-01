import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const faqs = [
    {
      q: 'How does TaskFlow AI convert PRDs into structured tasks?',
      a: 'TaskFlow AI integrates Gemini 2.5 Flash models to parse natural language requirements. It automatically extracts user stories, generates technical subtask checklists, tags priority levels, and calculates estimated engineering hours.',
    },
    {
      q: 'Can TaskFlow AI replace Jira, Linear, or Notion for our team?',
      a: 'Yes! TaskFlow AI combines fluid Kanban boards, Gantt timelines, collaborative files, team capacity analytics, and native AI assistants into one high-performance platform.',
    },
    {
      q: 'Is my data and codebase specification private?',
      a: 'Absolutely. We do not use customer data or project specifications to train public AI models. All data is encrypted in transit (TLS 1.3) and at rest (AES-256) with SOC2 Type II compliance.',
    },
    {
      q: 'Does it support SAML 2.0 & Okta Enterprise Single Sign-On?',
      a: 'Yes, our Enterprise tier includes zero-configuration SAML 2.0, Okta, Azure AD, and Google Workspace SSO integration along with granular Role-Based Access Controls (RBAC).',
    },
    {
      q: 'Can I export my project data anytime?',
      a: 'Yes! You can export all projects, tasks, timelines, and activity audit logs into JSON, CSV, or markdown format with a single click.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-900 text-white relative border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Got Questions? We’ve Got Answers.
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-slate-950/70 border border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-slate-100">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-indigo-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/50 pt-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
