import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Wand2, CheckCircle2, ArrowRight, FileText } from 'lucide-react';

export const AiTaskGenerator: React.FC = () => {
  const { createTask, projects, addToast } = useApp();
  const [prdText, setPrdText] = useState(
    'Implement a OAuth2 single-sign-on service supporting Google, GitHub, and Slack integrations with refresh token rotation and session invalidation.'
  );
  const [generatedTasks, setGeneratedTasks] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedTasks([
        {
          title: 'Setup OAuth2 Auth Server Endpoint & Redirect Handles',
          priority: 'urgent',
          estimatedHours: 12,
          labels: ['Backend', 'Security'],
        },
        {
          title: 'Implement Google & GitHub Provider Passport Strategies',
          priority: 'high',
          estimatedHours: 8,
          labels: ['Auth', 'OAuth'],
        },
        {
          title: 'Build Refresh Token Storage & Auto-Rotation Logic',
          priority: 'high',
          estimatedHours: 10,
          labels: ['Security', 'Tokens'],
        },
        {
          title: 'Create SSO Account Linking Settings UI Component',
          priority: 'medium',
          estimatedHours: 6,
          labels: ['Frontend', 'UI'],
        },
      ]);
      setIsGenerating(false);
      addToast({
        type: 'success',
        title: 'PRD Decomposition Complete',
        message: 'Generated 4 technical user stories from specifications.',
      });
    }, 1200);
  };

  const handleImportAll = () => {
    generatedTasks.forEach((gt) => {
      createTask({
        title: gt.title,
        description: 'Auto-decomposed from PRD by TaskFlow AI Generator',
        status: 'todo',
        priority: gt.priority,
        projectId: projects[0]?.id || 'p-1',
        projectName: projects[0]?.name || 'TaskFlow',
        assigneeIds: ['u-1'],
        dueDate: '2026-08-20',
        estimatedHours: gt.estimatedHours,
        loggedHours: 0,
        labels: gt.labels,
        subtasks: [],
      });
    });

    addToast({
      type: 'success',
      title: 'Tasks Imported!',
      message: 'Added 4 new tasks to Sprint 14 board.',
    });
    setGeneratedTasks([]);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-500">
          <Wand2 className="w-5 h-5" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            AI PRD Task Generator
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Paste your Feature Specs, PRD document, or raw notes. TaskFlow AI will automatically extract engineering user stories, estimate story points, and tag dependencies.
        </p>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Feature Specification / PRD Document
          </label>
          <textarea
            rows={5}
            value={prdText}
            onChange={(e) => setPrdText(e.target.value)}
            className="w-full p-4 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
        >
          <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Decomposing PRD Architecture...' : 'Decompose PRD into Tasks'}</span>
        </button>
      </div>

      {/* Generated Preview List */}
      {generatedTasks.length > 0 && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Extracted Engineering User Stories ({generatedTasks.length})
            </h4>
            <button
              onClick={handleImportAll}
              className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-md shadow-emerald-600/30"
            >
              + Bulk Add All to Sprint Board
            </button>
          </div>

          <div className="space-y-3">
            {generatedTasks.map((gt, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{gt.title}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-400">Est. {gt.estimatedHours}h</span>
                    {gt.labels.map((l: string) => (
                      <span key={l} className="px-1.5 py-0.5 text-[9px] rounded bg-indigo-500/10 text-indigo-500 font-semibold">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase">
                  {gt.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
