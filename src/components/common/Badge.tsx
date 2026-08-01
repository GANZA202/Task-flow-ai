import React from 'react';
import { Priority, TaskStatus, ProjectStatus } from '../../types';

interface BadgeProps {
  type: 'priority' | 'taskStatus' | 'projectStatus' | 'role' | 'tag';
  value: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, value, className = '' }) => {
  let styleClasses = 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  let label = value;

  if (type === 'priority') {
    const p = value as Priority;
    if (p === 'urgent') styleClasses = 'bg-rose-500/10 text-rose-500 dark:text-rose-400 border-rose-500/30 font-semibold';
    else if (p === 'high') styleClasses = 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
    else if (p === 'medium') styleClasses = 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
    else styleClasses = 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30';
    label = p.toUpperCase();
  } else if (type === 'taskStatus') {
    const s = value as TaskStatus;
    if (s === 'done') {
      styleClasses = 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      label = 'Done';
    } else if (s === 'in_progress') {
      styleClasses = 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
      label = 'In Progress';
    } else if (s === 'in_review') {
      styleClasses = 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
      label = 'In Review';
    } else if (s === 'todo') {
      styleClasses = 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30';
      label = 'To Do';
    } else {
      styleClasses = 'bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-500/30';
      label = 'Backlog';
    }
  } else if (type === 'projectStatus') {
    const ps = value as ProjectStatus;
    if (ps === 'active') {
      styleClasses = 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      label = 'Active';
    } else if (ps === 'at_risk') {
      styleClasses = 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30';
      label = 'At Risk';
    } else if (ps === 'completed') {
      styleClasses = 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30';
      label = 'Completed';
    } else if (ps === 'planning') {
      styleClasses = 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30';
      label = 'Planning';
    } else {
      styleClasses = 'bg-slate-500/10 text-slate-500 dark:text-slate-400 border-slate-500/30';
      label = 'On Hold';
    }
  } else if (type === 'role') {
    styleClasses = 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20 font-mono text-[10px] uppercase tracking-wider';
  } else if (type === 'tag') {
    styleClasses = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border backdrop-blur-sm transition-colors ${styleClasses} ${className}`}
    >
      {label}
    </span>
  );
};
