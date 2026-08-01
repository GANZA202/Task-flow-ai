import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Users, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const AiSprintPlanner: React.FC = () => {
  const { users, tasks } = useApp();

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              <span>AI Intelligent Capacity & Workload Balancer</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sprint 14 capacity prediction based on engineer historical velocity and story points
            </p>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold border border-emerald-500/20">
            Sprint Status: Balanced (94%)
          </span>
        </div>

        {/* Member Capacity Bars */}
        <div className="space-y-4 pt-2">
          {users.map((u) => {
            const assignedTasks = tasks.filter((t) => t.assigneeIds.includes(u.id));
            const totalHours = assignedTasks.reduce((s, t) => s + t.estimatedHours, 0);
            const capacityLimit = 40; // 40h sprint limit
            const percentage = Math.min(100, Math.round((totalHours / capacityLimit) * 100));

            return (
              <div key={u.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">{u.name}</p>
                      <p className="text-[10px] text-slate-400">{u.role} • {u.department}</p>
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {totalHours} hrs / {capacityLimit} hrs
                    </span>
                    <span className="block text-[10px] text-slate-400">
                      {percentage}% allocated
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      percentage > 90
                        ? 'bg-rose-500'
                        : percentage > 75
                        ? 'bg-amber-500'
                        : 'bg-indigo-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
