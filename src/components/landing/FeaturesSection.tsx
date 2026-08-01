import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Kanban,
  LineChart,
  Bot,
  ShieldCheck,
  Zap,
  Users,
  Clock,
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Bot,
      title: 'AI Task Decomposer',
      description: 'Paste any PRD, Slack thread, or requirement doc. TaskFlow AI converts text into structured user stories, acceptance criteria, and time estimates in seconds.',
      badge: 'Gemini 2.5 Powered',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Kanban,
      title: 'High-Velocity Kanban Boards',
      description: 'Fluid drag-and-drop boards equipped with WIP limit alerts, custom priority badges, automated subtasks checklist, and live assignee indicators.',
      badge: 'Real-time',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: LineChart,
      title: 'Predictive Risk & Analytics',
      description: 'Never miss a sprint deadline again. Machine learning models continuously compute delay risk scores and highlight developer capacity bottlenecks.',
      badge: 'Smart Insights',
      color: 'from-amber-500 to-rose-500',
    },
    {
      icon: Sparkles,
      title: 'Autonomous Sprint Planner',
      description: 'Automatically balance team workloads across 2-week sprints based on historical velocity, individual capacity, and holiday schedules.',
      badge: 'Auto-Balancing',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Clock,
      title: 'Interactive Gantt & Timelines',
      description: 'Visual project roadmaps with drag-to-reschedule milestone markers, dependency mapping, and multi-project portfolio views.',
      badge: 'Portfolio View',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Users,
      title: 'Granular RBAC & Enterprise SSO',
      description: 'Empower administrators with role-based permissions (Owner, Admin, Lead, Member, Viewer) alongside Okta, Azure AD, and SAML 2.0 SSO.',
      badge: 'Enterprise Grade',
      color: 'from-blue-500 to-indigo-500',
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-xs font-bold font-mono tracking-widest text-indigo-400 uppercase">
            Built for Modern High-Growth Teams
          </h2>
          <p className="mt-3 text-3xl sm:text-5xl font-black text-slate-100 tracking-tight">
            Everything You Need to Ship 10x Faster
          </p>
          <p className="mt-4 text-base text-slate-400">
            TaskFlow AI combines deep project management craftsmanship with autonomous AI intelligence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 rounded-3xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1 shadow-xl overflow-hidden"
              >
                {/* Glow pill */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-3 py-1 text-[11px] font-mono font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-indigo-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
