import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, Play, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <section className="relative overflow-hidden pt-16 pb-24 bg-slate-950 text-white">
      {/* Background Animated Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/20 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Release Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold backdrop-blur-md mb-8"
        >
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span>Announcing TaskFlow AI 2.5 • Next-Gen Autonomous Project Management</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-100 leading-[1.1] max-w-5xl mx-auto"
        >
          Orchestrate Engineering & Team Sprints with{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Autonomous AI Precision
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
        >
          Replace fragmented tools with a single unified workspace. TaskFlow AI auto-breaks PRDs into tasks, calculates sprint risk, and balances workloads in real time.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => setCurrentView('app')}
            className="inline-flex items-center gap-3 px-8 py-4 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-2xl shadow-2xl shadow-indigo-600/40 hover:scale-[1.03] transition-all"
          >
            <span>Launch Workspace Free</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href="#demo"
            className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-2xl backdrop-blur-md transition-all"
          >
            <Play className="w-4 h-4 fill-current text-indigo-400" />
            <span>Interactive Demo</span>
          </a>
        </motion.div>

        {/* Key USPs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Instant 1-Click Setup</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II Certified</span>
          </div>
        </div>

        {/* Glassmorphic App Screenshot / Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 relative mx-auto max-w-6xl rounded-3xl p-3 bg-gradient-to-b from-slate-800/80 via-slate-900/50 to-slate-950 border border-slate-800 shadow-2xl backdrop-blur-2xl"
        >
          <div className="rounded-2xl bg-slate-900 overflow-hidden border border-slate-800 text-left p-6">
            {/* Window bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-4 text-xs font-mono text-slate-400">
                  taskflow-ai-workspace.app/sprint-14
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Sync
                </span>
              </div>
            </div>

            {/* Simulated UI Content */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Sprint Burndown Card */}
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-200">Sprint 14 Burndown</h4>
                  <Zap className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Velocity Completion</span>
                    <span className="font-bold text-emerald-400">94% (52 pts)</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full w-[94%]" />
                  </div>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/60">
                  <span>Capacity: 55 hrs</span>
                  <span className="text-indigo-400 font-semibold">AI Recommended</span>
                </div>
              </div>

              {/* Middle Column: Active Kanban Items */}
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-200">In Progress Kanban</h4>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-500/20 text-indigo-300">
                    3 Tasks
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-2">
                  <div className="flex justify-between font-mono text-slate-400 text-[10px]">
                    <span>TF-102</span>
                    <span className="text-amber-400 font-bold">URGENT</span>
                  </div>
                  <p className="font-semibold text-slate-200">AI Task Breakdown & Auto-Categorization</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Aisha P. & Sarah C.</span>
                    <span className="text-emerald-400 font-semibold">AI Risk: 12%</span>
                  </div>
                </div>
              </div>

              {/* Right Column: AI Risk Prediction */}
              <div className="p-5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-200">Predictive AI Insights</h4>
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20 text-xs space-y-1">
                  <p className="font-semibold text-purple-300">Zero Bottlenecks Detected</p>
                  <p className="text-[11px] text-slate-400">
                    Frontend & AI engine teams are aligned for target release on Aug 30.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
