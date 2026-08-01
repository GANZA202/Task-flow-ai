import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, ShieldAlert, Trash2, Save, Archive } from 'lucide-react';

export const ProjectSettings: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const { selectedProject, updateProjectStatus, addToast, setActiveTab } = useApp();
  const [name, setName] = useState(selectedProject?.name || 'TaskFlow NextGen Web App');
  const [category, setCategory] = useState(selectedProject?.category || 'Product Engineering');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Project Settings Saved',
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          General Settings
        </h3>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-4">
        <div className="flex items-center gap-2 text-rose-500">
          <ShieldAlert className="w-5 h-5" />
          <h3 className="text-base font-bold">Danger Zone</h3>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Archiving or deleting a project permanently removes all attached tasks, sprint burndown history, and files.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              if (selectedProject) updateProjectStatus(selectedProject.id, 'on_hold');
            }}
            className="px-4 py-2 rounded-xl border border-rose-500/30 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
          >
            Archive Project
          </button>
          <button
            onClick={() => {
              addToast({
                type: 'warning',
                title: 'Project Removed',
              });
              setActiveTab('projects');
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
          >
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
};
