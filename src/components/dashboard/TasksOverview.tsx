import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { TaskStatus } from '../../types';
import { CheckCircle2, Clock, ArrowRight, User as UserIcon } from 'lucide-react';

export const TasksOverview: React.FC = () => {
  const { tasks, users, setSelectedTaskId, setIsTaskDetailOpen, updateTaskStatus, setActiveTab } =
    useApp();
  const [filter, setFilter] = useState<'all' | TaskStatus>('all');

  const filteredTasks = tasks.filter((t) => (filter === 'all' ? true : t.status === filter));

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Active Sprint Tasks
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Overview of sprint 14 deliverables and task statuses
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-medium">
            {(['all', 'in_progress', 'todo', 'done'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1 rounded-lg capitalize transition-colors ${
                  filter === st
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 font-bold shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Table / List */}
        <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
          {filteredTasks.slice(0, 6).map((task) => {
            const assignees = users.filter((u) => task.assigneeIds.includes(u.id));
            const isDone = task.status === 'done';

            return (
              <div
                key={task.id}
                onClick={() => {
                  setSelectedTaskId(task.id);
                  setIsTaskDetailOpen(true);
                }}
                className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 bg-slate-50/50 dark:bg-slate-800/30 hover:bg-white dark:hover:bg-slate-800/70 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0 pr-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      updateTaskStatus(task.id, isDone ? 'in_progress' : 'done');
                    }}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                      isDone
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500'
                    }`}
                  >
                    {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-indigo-500 shrink-0">
                        {task.key}
                      </span>
                      <p
                        className={`text-xs font-semibold truncate ${
                          isDone
                            ? 'line-through text-slate-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>
                    </div>
                    <p className="text-[10px] text-slate-400 truncate mt-0.5">
                      {task.projectName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Badge type="priority" value={task.priority} />

                  {/* Assignees avatars */}
                  <div className="hidden sm:flex items-center -space-x-1.5">
                    {assignees.map((a) => (
                      <img
                        key={a.id}
                        src={a.avatar}
                        alt={a.name}
                        title={a.name}
                        className="w-6 h-6 rounded-full object-cover ring-2 ring-white dark:ring-slate-900"
                      />
                    ))}
                  </div>

                  <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" />
                    {task.dueDate}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <span className="text-xs text-slate-400">Showing {filteredTasks.length} tasks</span>
        <button
          onClick={() => setActiveTab('tasks')}
          className="text-xs font-bold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1"
        >
          <span>View Full Kanban & Task List</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
