import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { TaskStatus, Priority } from '../../types';
import {
  CheckSquare,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  User as UserIcon,
  SlidersHorizontal,
} from 'lucide-react';

export const TaskList: React.FC = () => {
  const {
    tasks,
    users,
    projects,
    setSelectedTaskId,
    setIsTaskDetailOpen,
    setIsCreateTaskOpen,
    updateTaskStatus,
  } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | Priority>('all');

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.key.toLowerCase().includes(search.toLowerCase()) ||
      t.projectName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
            Task Management Directory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track user stories, subtask checklists, priorities, and deadlines
          </p>
        </div>

        <button
          onClick={() => setIsCreateTaskOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Create Task</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by key, title, or project name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Status Select */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="backlog">Backlog</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="in_review">In Review</option>
            <option value="done">Done</option>
          </select>

          {/* Priority Select */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Task List Table */}
      <div className="rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="px-6 py-3.5">Key & Title</th>
                <th className="px-6 py-3.5">Project</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Priority</th>
                <th className="px-6 py-3.5">Assignees</th>
                <th className="px-6 py-3.5">Due Date</th>
                <th className="px-6 py-3.5 text-right">Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTasks.map((t) => {
                const assignees = users.filter((u) => t.assigneeIds.includes(u.id));
                const isDone = t.status === 'done';

                return (
                  <tr
                    key={t.id}
                    onClick={() => {
                      setSelectedTaskId(t.id);
                      setIsTaskDetailOpen(true);
                    }}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateTaskStatus(t.id, isDone ? 'in_progress' : 'done');
                          }}
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500'
                          }`}
                        >
                          {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </button>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-bold text-indigo-500">
                              {t.key}
                            </span>
                            <p
                              className={`font-bold ${
                                isDone
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {t.title}
                            </p>
                          </div>
                          {t.aiRiskScore && t.aiRiskScore > 30 && (
                            <span className="text-[10px] text-amber-500 font-semibold">
                              AI Risk: {t.aiRiskScore}% delay
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-400">
                      {t.projectName}
                    </td>

                    <td className="px-6 py-4">
                      <Badge type="taskStatus" value={t.status} />
                    </td>

                    <td className="px-6 py-4">
                      <Badge type="priority" value={t.priority} />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center -space-x-1.5">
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
                    </td>

                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-mono">
                      {t.dueDate}
                    </td>

                    <td className="px-6 py-4 text-right font-mono font-bold text-slate-700 dark:text-slate-300">
                      {t.estimatedHours}h
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
