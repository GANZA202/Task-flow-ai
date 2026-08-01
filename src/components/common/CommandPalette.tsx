import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  FolderKanban,
  CheckSquare,
  Users,
  Sparkles,
  BarChart3,
  Settings,
  ArrowRight,
  Plus,
  Zap,
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    projects,
    tasks,
    setActiveTab,
    setSelectedProjectId,
    setSelectedTaskId,
    setIsTaskDetailOpen,
    setIsCreateTaskOpen,
    setIsCreateProjectOpen,
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.key.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommandPaletteOpen(false)}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-10 overflow-hidden"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <Search className="w-5 h-5 text-indigo-500 shrink-0 mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Type a command or search projects, tasks, AI actions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md">
              ESC
            </kbd>
          </div>

          {/* Results Area */}
          <div className="max-h-96 overflow-y-auto p-2 space-y-4">
            {/* Quick Actions */}
            <div>
              <p className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Quick Actions & AI
              </p>
              <div className="space-y-1 mt-1">
                <button
                  onClick={() => {
                    setIsCommandPaletteOpen(false);
                    setIsCreateTaskOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Plus className="w-4 h-4 text-indigo-500" />
                    <span>Create New Task</span>
                  </div>
                  <kbd className="text-[10px] font-mono text-slate-400">Task</kbd>
                </button>

                <button
                  onClick={() => {
                    setIsCommandPaletteOpen(false);
                    setIsCreateProjectOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <FolderKanban className="w-4 h-4 text-purple-500" />
                    <span>Create New Project</span>
                  </div>
                  <kbd className="text-[10px] font-mono text-slate-400">Project</kbd>
                </button>

                <button
                  onClick={() => {
                    setIsCommandPaletteOpen(false);
                    setActiveTab('ai');
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 hover:text-indigo-500 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                    <span className="font-semibold">Launch AI Assistant & Sprint Planner</span>
                  </div>
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div>
              <p className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Navigate
              </p>
              <div className="grid grid-cols-2 gap-1 mt-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: Zap },
                  { id: 'projects', label: 'Projects Hub', icon: FolderKanban },
                  { id: 'tasks', label: 'Tasks Board', icon: CheckSquare },
                  { id: 'team', label: 'Team Members', icon: Users },
                  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                  { id: 'settings', label: 'Workspace Settings', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsCommandPaletteOpen(false);
                      setActiveTab(item.id as any);
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <item.icon className="w-4 h-4 text-slate-400" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Projects matching query */}
            {filteredProjects.length > 0 && (
              <div>
                <p className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Projects ({filteredProjects.length})
                </p>
                <div className="space-y-1 mt-1">
                  {filteredProjects.slice(0, 4).map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => {
                        setIsCommandPaletteOpen(false);
                        setSelectedProjectId(proj.id);
                        setActiveTab('project-detail');
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: proj.color }}
                        />
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {proj.name}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tasks matching query */}
            {filteredTasks.length > 0 && (
              <div>
                <p className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Tasks ({filteredTasks.length})
                </p>
                <div className="space-y-1 mt-1">
                  {filteredTasks.slice(0, 5).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setIsCommandPaletteOpen(false);
                        setSelectedTaskId(t.id);
                        setIsTaskDetailOpen(true);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="font-mono text-indigo-500 font-semibold shrink-0">
                          {t.key}
                        </span>
                        <span className="truncate text-slate-800 dark:text-slate-200">
                          {t.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 uppercase shrink-0">
                        {t.status.replace('_', ' ')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
