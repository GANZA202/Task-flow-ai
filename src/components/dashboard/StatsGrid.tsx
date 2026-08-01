import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckSquare, FolderKanban, Sparkles, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';

export const StatsGrid: React.FC = () => {
  const { tasks, projects, users } = useApp();

  const completedCount = tasks.filter((t) => t.status === 'done').length;
  const activeProjectsCount = projects.filter((p) => p.status === 'active').length;
  const totalStoryPoints = tasks.reduce((sum, t) => sum + t.estimatedHours, 0);

  const stats = [
    {
      title: 'Active Projects',
      value: `${activeProjectsCount} / ${projects.length}`,
      change: '+2 this month',
      isPositive: true,
      icon: FolderKanban,
      color: 'from-purple-500 to-indigo-500',
    },
    {
      title: 'Tasks Completed',
      value: `${completedCount} / ${tasks.length}`,
      change: `${Math.round((completedCount / (tasks.length || 1)) * 100)}% completion`,
      isPositive: true,
      icon: CheckSquare,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'AI Sprint Efficiency',
      value: '96.4%',
      change: '+4.2% AI velocity boost',
      isPositive: true,
      icon: Sparkles,
      color: 'from-amber-500 to-rose-500',
    },
    {
      title: 'Team Workload',
      value: `${totalStoryPoints} hrs`,
      change: `${users.length} active engineers`,
      isPositive: true,
      icon: Users,
      color: 'from-sky-500 to-blue-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="p-5 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {stat.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-md`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
              {stat.value}
            </p>

            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {stat.change}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
