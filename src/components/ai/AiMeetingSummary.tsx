import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export const AiMeetingSummary: React.FC = () => {
  const { createTask, projects, addToast } = useApp();
  const [transcript, setTranscript] = useState(
    "Sarah: 'In Sprint 14, we need to complete the Stripe checkout webhook security validation.'\nAlex: 'I'll handle the signature verification and replay attack prevention by Thursday.'\nElena: 'I'll finish the UI payment confirmation toast and state triggers.'"
  );

  const [summary, setSummary] = useState<any>(null);

  const handleSummarize = () => {
    setSummary({
      title: 'Sprint 14 Standup & Stripe Security Review',
      keyDecisions: [
        'Enforce HMAC SHA-256 signature verification on Stripe webhooks.',
        'Add 5-minute replay attack threshold window.',
      ],
      actionItems: [
        { assignee: 'Alex Rivera', task: 'Implement HMAC webhook signature verification' },
        { assignee: 'Elena Rostova', task: 'Build payment confirmation toast & state trigger' },
      ],
    });

    addToast({
      type: 'success',
      title: 'Meeting Transcript Processed',
      message: 'Extracted 2 action items and key decisions.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-500">
          <FileText className="w-5 h-5" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            AI Meeting Transcript & Standup Summarizer
          </h3>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Paste Meeting Notes or Audio Transcript
          </label>
          <textarea
            rows={4}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className="w-full p-4 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
          />
        </div>

        <button
          onClick={handleSummarize}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Summarize & Convert to Action Items</span>
        </button>
      </div>

      {summary && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {summary.title}
          </h4>

          <div>
            <h5 className="font-bold text-slate-400 uppercase text-[10px] mb-1">Key Decisions</h5>
            <ul className="list-disc list-inside space-y-1 text-slate-700 dark:text-slate-300">
              {summary.keyDecisions.map((kd: string, i: number) => (
                <li key={i}>{kd}</li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-400 uppercase text-[10px] mb-2">
              Action Items to Create
            </h5>
            <div className="space-y-2">
              {summary.actionItems.map((ai: any, idx: number) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <span className="font-bold text-indigo-500">@{ai.assignee}</span>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{ai.task}</p>
                  </div>
                  <button
                    onClick={() => {
                      createTask({
                        title: ai.task,
                        description: `Created from meeting transcript. Assignee: ${ai.assignee}`,
                        status: 'todo',
                        priority: 'high',
                        projectId: projects[0]?.id || 'p-1',
                        projectName: projects[0]?.name || 'TaskFlow',
                        assigneeIds: ['u-1'],
                        dueDate: '2026-08-18',
                        estimatedHours: 6,
                        loggedHours: 0,
                        labels: ['Meeting Action'],
                        subtasks: [],
                      });
                      addToast({
                        type: 'success',
                        title: 'Task Created from Transcript',
                      });
                    }}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold"
                  >
                    + Add Task
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
