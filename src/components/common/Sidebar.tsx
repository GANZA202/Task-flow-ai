import React from 'react';
import { useApp, AppTab } from '../../context/AppContext';
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Sparkles,
  BarChart3,
  Settings,
  Plus,
  Zap,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen = false,
  onMobileClose,
}) => {
  const {
    activeTab,
    setActiveTab,
    projects,
    selectedProjectId,
    setSelectedProjectId,
    setIsCreateProjectOpen,
    setIsCreateTaskOpen,
    setCurrentView,
  } = useApp();

  const mainNav: { id: AppTab; label: string; icon: any; isAi?: boolean }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'ai', label: 'AI Suite', icon: Sparkles, isAi: true },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (tab: AppTab) => {
    setActiveTab(tab);
    if (onMobileClose) onMobileClose();
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between p-4 bg-[#0c0c0e] text-slate-300 border-r border-white/10">
      {/* Top: Brand Header */}
      <div>
        <div className="flex items-center justify-between px-2 mb-6">
          <div
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-base font-black text-white tracking-tight flex items-center gap-1.5">
                TaskFlow <span className="text-indigo-400 font-mono text-xs font-bold">AI</span>
              </span>
              <p className="text-[10px] text-slate-400 font-mono">v2.5 Enterprise</p>
            </div>
          </div>
        </div>

        {/* Quick Action Button */}
        <button
          onClick={() => {
            setIsCreateTaskOpen(true);
            if (onMobileClose) onMobileClose();
          }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 mb-6 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>New Task</span>
        </button>

        {/* Navigation Section */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Main Navigation
          </p>
          {mainNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      item.isAi ? 'text-amber-400 animate-pulse' : ''
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.isAi && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    AI
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Projects Sublist */}
        <div className="mt-8">
          <div className="flex items-center justify-between px-3 mb-2">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Active Projects
            </p>
            <button
              onClick={() => {
                setIsCreateProjectOpen(true);
                if (onMobileClose) onMobileClose();
              }}
              className="text-slate-400 hover:text-indigo-400 p-1 rounded-md transition-colors"
              title="Create Project"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1 max-h-48 overflow-y-auto">
            {projects.map((proj) => {
              const isSelected =
                activeTab === 'project-detail' && selectedProjectId === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setActiveTab('project-detail');
                    if (onMobileClose) onMobileClose();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors ${
                    isSelected
                      ? 'bg-slate-800 text-white font-medium'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: proj.color }}
                    />
                    <span className="truncate">{proj.name}</span>
                  </div>
                  {isSelected && <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom: Landing Page return & Workspace indicator */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <button
          onClick={() => setCurrentView('landing')}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
        >
          <span>View Public Landing Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>

        <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-800 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <div className="text-[11px]">
            <p className="text-slate-200 font-semibold leading-tight">Workspace Active</p>
            <p className="text-slate-400 text-[10px]">Real-time Sync ON</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 shrink-0 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-72 z-50"
          >
            {sidebarContent}
          </motion.div>
        </div>
      )}
    </>
  );
};
