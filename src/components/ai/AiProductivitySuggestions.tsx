import React from 'react';
import { Sparkles, Zap, Clock, ShieldCheck, Check } from 'lucide-react';
import { mockAiInsights } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export const AiProductivitySuggestions: React.FC = () => {
  const { addToast } = useApp();

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-500">
          <Zap className="w-5 h-5" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Developer Focus & Velocity Recommendations
          </h3>
        </div>

        <div className="space-y-3">
          {mockAiInsights.productivitySuggestions.map((sug) => (
            <div
              key={sug.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{sug.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{sug.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-[11px] font-bold text-emerald-500">
                  {sug.impact}
                </span>
                <button
                  onClick={() =>
                    addToast({
                      type: 'success',
                      title: 'Recommendation Applied',
                      message: `${sug.title} implemented.`,
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
