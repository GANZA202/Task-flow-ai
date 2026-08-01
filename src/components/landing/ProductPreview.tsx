import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Kanban, LineChart, ShieldAlert, CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProductPreview: React.FC = () => {
  const { setCurrentView, setActiveTab } = useApp();
  const [activeTab, setActiveDemoTab] = useState<'ai' | 'kanban' | 'analytics' | 'risk'>('ai');

  const tabs = [
    { id: 'ai', label: 'AI Task Generator', icon: Sparkles },
    { id: 'kanban', label: 'Interactive Kanban', icon: Kanban },
    { id: 'analytics', label: 'Velocity Charts', icon: LineChart },
    { id: 'risk', label: 'Predictive Risk Radar', icon: ShieldAlert },
  ];

  return (
    <section id="demo" className="py-24 bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-3 py-1 text-xs font-mono font-bold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Interactive Product Tour
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Try TaskFlow AI Right Here
          </h2>
          <p className="mt-3 text-slate-400">
            Click through the interactive showcase below to preview the live experience.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveDemoTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Box */}
        <div className="rounded-3xl p-6 bg-slate-900 border border-slate-800 shadow-2xl min-h-[420px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                    <span className="text-sm font-semibold text-slate-200">
                      AI Requirement Decomposer Prompt:
                    </span>
                  </div>
                  <span className="text-xs font-mono text-indigo-400">Gemini 2.5 Flash</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 font-mono text-xs text-slate-300">
                  "Build dark mode CSS variables, global Cmd+K palette, and real-time sprint burndown chart for release v2.5."
                </div>

                <div className="space-y-3 pt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Generated Tasks Output (3 Tasks Extracted):
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold">TF-101</span>
                      <p className="text-xs font-bold text-white">Implement Dark Mode Theme</p>
                      <p className="text-[11px] text-slate-400">Estimated: 8 hrs • High Priority</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold">TF-102</span>
                      <p className="text-xs font-bold text-white">Cmd+K Command Palette</p>
                      <p className="text-[11px] text-slate-400">Estimated: 6 hrs • Medium Priority</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold">TF-103</span>
                      <p className="text-xs font-bold text-white">Recharts Velocity Burndown</p>
                      <p className="text-[11px] text-slate-400">Estimated: 12 hrs • High Priority</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'kanban' && (
              <motion.div
                key="kanban"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">TO DO (1)</span>
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                    <p className="font-semibold text-white">SEC-301 SAML 2.0 Okta Integration</p>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-500/20 text-rose-300">
                      URGENT
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">IN PROGRESS (2)</span>
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                    <p className="font-semibold text-white">TF-102 AI Task Breakdown Engine</p>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-500 h-full w-[65%]" />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">DONE (1)</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>TF-101 Dark Mode Switcher</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">Sprint 10–15 Velocity Trend</h4>
                    <p className="text-xs text-slate-400">Planned Story Points vs Completed Points</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    +18% Sprint Efficiency
                  </span>
                </div>
                <div className="h-44 flex items-end justify-between gap-4 pt-6 px-4">
                  {[
                    { sprint: 'S10', height: '60%', count: '32 pts' },
                    { sprint: 'S11', height: '70%', count: '38 pts' },
                    { sprint: 'S12', height: '80%', count: '42 pts' },
                    { sprint: 'S13', height: '85%', count: '45 pts' },
                    { sprint: 'S14', height: '95%', count: '52 pts' },
                  ].map((item) => (
                    <div key={item.sprint} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-[10px] text-slate-400 font-mono">{item.count}</span>
                      <div className="w-full bg-slate-800 rounded-t-lg relative group overflow-hidden" style={{ height: item.height }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-600 to-purple-500 group-hover:from-indigo-500 group-hover:to-purple-400 transition-colors" />
                      </div>
                      <span className="text-xs font-bold text-slate-300">{item.sprint}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'risk' && (
              <motion.div
                key="risk"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-rose-400" />
                    <div>
                      <p className="text-sm font-bold text-rose-200">
                        Project "Enterprise Security & SSO" Delay Risk: 78%
                      </p>
                      <p className="text-xs text-slate-400">
                        Unassigned SAML tasks may delay Aug 15 deadline.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setCurrentView('app');
                      setActiveTab('ai');
                    }}
                    className="px-3 py-1.5 text-xs font-bold bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors"
                  >
                    AI Auto-Reassign
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA Banner inside box */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-400">
              Ready to experience full autonomous project management?
            </span>
            <button
              onClick={() => setCurrentView('app')}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all"
            >
              <span>Launch Full App</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
