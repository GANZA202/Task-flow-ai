import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KanbanBoard } from './KanbanBoard';
import { TimelineView } from './TimelineView';
import { ProjectFiles } from './ProjectFiles';
import { ProjectSettings } from './ProjectSettings';
import { Badge } from '../common/Badge';
import {
  Kanban,
  Clock,
  Folder,
  Settings,
  ArrowLeft,
  Plus,
  Users,
} from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { selectedProject, setActiveTab, setIsCreateTaskOpen, users } = useApp();
  const [subTab, setSubTab] = useState<'kanban' | 'timeline' | 'files' | 'settings'>('kanban');

  if (!selectedProject) {
    return (
      <div className="p-8 text-center text-slate-500">
        Project not found.{' '}
        <button onClick={() => setActiveTab('projects')} className="text-indigo-500 underline">
          Back to list
        </button>
      </div>
    );
  }

  const teamMembers = users.filter((u) => selectedProject.teamMemberIds.includes(u.id));

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <button
            onClick={() => setActiveTab('projects')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects Hub</span>
          </button>

          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full ring-4 ring-slate-100 dark:ring-slate-800"
              style={{ backgroundColor: selectedProject.color }}
            />
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
              {selectedProject.name}
            </h2>
            <span className="font-mono text-xs font-bold text-slate-400">
              ({selectedProject.key})
            </span>
            <Badge type="projectStatus" value={selectedProject.status} />
          </div>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
            {selectedProject.description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Team Avatars */}
          <div className="flex items-center -space-x-2">
            {teamMembers.map((m) => (
              <img
                key={m.id}
                src={m.avatar}
                alt={m.name}
                title={`${m.name} (${m.role})`}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-white dark:ring-slate-900"
              />
            ))}
          </div>

          <button
            onClick={() => setIsCreateTaskOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {[
          { id: 'kanban', label: 'Kanban Board', icon: Kanban },
          { id: 'timeline', label: 'Timeline & Gantt', icon: Clock },
          { id: 'files', label: 'Files & Specs', icon: Folder },
          { id: 'settings', label: 'Project Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {subTab === 'kanban' && <KanbanBoard projectId={selectedProject.id} />}
        {subTab === 'timeline' && <TimelineView projectId={selectedProject.id} />}
        {subTab === 'files' && <ProjectFiles projectId={selectedProject.id} />}
        {subTab === 'settings' && <ProjectSettings projectId={selectedProject.id} />}
      </div>
    </div>
  );
};
