import React from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { Badge } from '../common/Badge';

export const TimelineView: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const { tasks, projects } = useApp();

  const targetTasks = projectId
    ? tasks.filter((t) => t.projectId === projectId)
    : tasks;

  const weeks = ['Aug W1', 'Aug W2', 'Aug W3', 'Aug W4', 'Sep W1', 'Sep W2'];

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Sprint Timeline & Gantt Roadmap
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Milestone dates, task durations, and engineering dependencies
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1 text-slate-500">
            <span className="w-2.5 h-2.5 rounded bg-indigo-500" />
            In Progress
          </span>
          <span className="flex items-center gap-1 text-slate-500">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500" />
            Done
          </span>
        </div>
      </div>

      {/* Timeline Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header */}
          <div className="grid grid-cols-12 gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 font-mono text-[10px] uppercase font-bold text-slate-400">
            <div className="col-span-4">Deliverable / Task</div>
            <div className="col-span-8 grid grid-cols-6 gap-2 text-center">
              {weeks.map((w) => (
                <div key={w}>{w}</div>
              ))}
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {targetTasks.map((t, idx) => {
              const startOffset = (idx % 3) + 1; // 1, 2, or 3
              const colSpan = Math.min(6 - startOffset, (idx % 2) + 2); // 2 or 3

              return (
                <div key={t.id} className="grid grid-cols-12 gap-2 py-3 items-center text-xs">
                  <div className="col-span-4 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-indigo-500 shrink-0">
                        {t.key}
                      </span>
                      <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {t.title}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-8 grid grid-cols-6 gap-2 items-center relative h-8">
                    <div
                      className={`absolute rounded-xl h-6 flex items-center px-3 text-[10px] font-bold text-white shadow-sm transition-all ${
                        t.status === 'done'
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600'
                      }`}
                      style={{
                        left: `${((startOffset - 1) / 6) * 100}%`,
                        width: `${(colSpan / 6) * 100}%`,
                      }}
                    >
                      <span className="truncate">{t.estimatedHours}h est.</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
