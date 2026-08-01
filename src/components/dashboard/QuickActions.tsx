import React from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, FolderKanban, Sparkles, Wand2, ShieldAlert } from 'lucide-react';

export const QuickActions: React.FC = () => {
  const {
    setIsCreateTaskOpen,
    setIsCreateProjectOpen,
    setActiveTab,
  } = useApp();

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Quick Actions & AI Operations
        </h4>
        <span className="text-[10px] font-mono text-indigo-500 font-semibold">
          1-Click Triggers
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setIsCreateTaskOpen(true)}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-left border border-slate-200/80 dark:border-slate-700/60 transition-all hover:scale-[1.02] group"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Create Task</p>
            <p className="text-[10px] text-slate-400">Add to sprint</p>
          </div>
        </button>

        <button
          onClick={() => setIsCreateProjectOpen(true)}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-left border border-slate-200/80 dark:border-slate-700/60 transition-all hover:scale-[1.02] group"
        >
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0 group-hover:bg-purple-500 group-hover:text-white transition-colors">
            <FolderKanban className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">New Project</p>
            <p className="text-[10px] text-slate-400">Setup roadmap</p>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('ai')}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-gradient-to-r from-amber-500/10 to-indigo-500/10 hover:from-amber-500/20 hover:to-indigo-500/20 text-left border border-amber-500/20 transition-all hover:scale-[1.02] group"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <span>AI Task Generator</span>
            </p>
            <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">Decompose PRD</p>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('ai')}
          className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-left border border-slate-200/80 dark:border-slate-700/60 transition-all hover:scale-[1.02] group"
        >
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 group-hover:bg-rose-500 group-hover:text-white transition-colors">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Risk Radar</p>
            <p className="text-[10px] text-slate-400">Predict delay</p>
          </div>
        </button>
      </div>
    </div>
  );
};
