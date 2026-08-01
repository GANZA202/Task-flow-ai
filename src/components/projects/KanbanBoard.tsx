import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TaskStatus } from '../../types';
import { Badge } from '../common/Badge';
import {
  Plus,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Sparkles,
  Paperclip,
  MessageSquare,
  ArrowRightLeft,
} from 'lucide-react';

export const KanbanBoard: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const {
    tasks,
    users,
    updateTaskStatus,
    setSelectedTaskId,
    setIsTaskDetailOpen,
    setIsCreateTaskOpen,
  } = useApp();

  const columns: { id: TaskStatus; title: string; color: string; wipLimit?: number }[] = [
    { id: 'backlog', title: 'Backlog', color: 'border-slate-500/50' },
    { id: 'todo', title: 'To Do', color: 'border-cyan-500/50', wipLimit: 8 },
    { id: 'in_progress', title: 'In Progress', color: 'border-indigo-500/50', wipLimit: 5 },
    { id: 'in_review', title: 'In Review', color: 'border-amber-500/50', wipLimit: 4 },
    { id: 'done', title: 'Done', color: 'border-emerald-500/50' },
  ];

  const filteredTasks = projectId
    ? tasks.filter((t) => t.projectId === projectId)
    : tasks;

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-[1100px]">
        {columns.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          const isOverWip = col.wipLimit && colTasks.length > col.wipLimit;

          return (
            <div
              key={col.id}
              className="flex-1 min-w-[260px] rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between max-h-[750px]"
            >
              <div>
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full border ${col.color}`} />
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                      {col.title}
                    </h3>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {colTasks.length}
                    </span>
                  </div>

                  <button
                    onClick={() => setIsCreateTaskOpen(true)}
                    className="p-1 text-slate-400 hover:text-indigo-500 rounded-md transition-colors"
                    title="Add Card"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {isOverWip && (
                  <div className="mb-3 px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-500 text-[10px] font-semibold flex items-center gap-1">
                    <span>⚠️ WIP Limit Exceeded ({col.wipLimit} max)</span>
                  </div>
                )}

                {/* Cards Container */}
                <div className="space-y-3 overflow-y-auto max-h-[620px] pr-1">
                  {colTasks.length === 0 ? (
                    <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-300 dark:border-slate-800 rounded-xl">
                      No tasks in {col.title}
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const assignees = users.filter((u) => task.assigneeIds.includes(u.id));
                      const subtaskDone = task.subtasks.filter((st) => st.completed).length;

                      return (
                        <div
                          key={task.id}
                          onClick={() => {
                            setSelectedTaskId(task.id);
                            setIsTaskDetailOpen(true);
                          }}
                          className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-indigo-500/40 transition-all cursor-pointer space-y-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold text-indigo-500">
                              {task.key}
                            </span>
                            <Badge type="priority" value={task.priority} />
                          </div>

                          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-indigo-500 transition-colors">
                            {task.title}
                          </h4>

                          {/* AI Risk Score Pill if high */}
                          {task.aiRiskScore && task.aiRiskScore > 30 ? (
                            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-semibold">
                              <Sparkles className="w-3 h-3" />
                              <span>AI Delay Risk: {task.aiRiskScore}%</span>
                            </div>
                          ) : null}

                          {/* Subtasks Progress */}
                          {task.subtasks.length > 0 && (
                            <div className="space-y-1 pt-1">
                              <div className="flex justify-between text-[10px] text-slate-400">
                                <span>Checklist</span>
                                <span>
                                  {subtaskDone}/{task.subtasks.length}
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full bg-emerald-500 rounded-full"
                                  style={{
                                    width: `${(subtaskDone / task.subtasks.length) * 100}%`,
                                  }}
                                />
                              </div>
                            </div>
                          )}

                          {/* Card Footer */}
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                            {/* Quick column move options */}
                            <div className="flex items-center gap-2">
                              {col.id !== 'done' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const nextStatus: TaskStatus =
                                      col.id === 'backlog'
                                        ? 'todo'
                                        : col.id === 'todo'
                                        ? 'in_progress'
                                        : col.id === 'in_progress'
                                        ? 'in_review'
                                        : 'done';
                                    updateTaskStatus(task.id, nextStatus);
                                  }}
                                  className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-500 hover:text-white transition-colors"
                                  title="Advance Status"
                                >
                                  <ArrowRightLeft className="w-3 h-3" />
                                </button>
                              )}

                              {task.comments.length > 0 && (
                                <span className="flex items-center gap-0.5">
                                  <MessageSquare className="w-3 h-3" />
                                  {task.comments.length}
                                </span>
                              )}
                              {task.attachments.length > 0 && (
                                <span className="flex items-center gap-0.5">
                                  <Paperclip className="w-3 h-3" />
                                  {task.attachments.length}
                                </span>
                              )}
                            </div>

                            {/* Assignee Avatars */}
                            <div className="flex items-center -space-x-1.5">
                              {assignees.map((a) => (
                                <img
                                  key={a.id}
                                  src={a.avatar}
                                  alt={a.name}
                                  className="w-5 h-5 rounded-full object-cover ring-2 ring-white dark:ring-slate-900"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
