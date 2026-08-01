import React from 'react';
import { ShieldAlert, AlertCircle, CheckCircle2, Sparkles, TrendingDown } from 'lucide-react';
import { mockAiInsights } from '../../data/mockData';

export const AiRiskAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-rose-500">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              AI Risk Radar & Delay Diagnostics
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold border border-rose-500/20">
            2 Risks Flagged
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {mockAiInsights.riskPredictions.map((risk) => (
            <div
              key={risk.id}
              className={`p-5 rounded-2xl border ${
                risk.severity === 'high'
                  ? 'bg-rose-500/5 border-rose-500/20'
                  : 'bg-amber-500/5 border-amber-500/20'
              } space-y-3`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                  {risk.projectKey}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                    risk.severity === 'high'
                      ? 'bg-rose-500 text-white'
                      : 'bg-amber-500 text-slate-900'
                  }`}
                >
                  {risk.severity} Risk ({risk.probability}% Prob)
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {risk.riskFactor}
              </h4>

              <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs">
                <span className="font-bold text-indigo-500 block mb-0.5">
                  AI Recommendation:
                </span>
                <p className="text-slate-600 dark:text-slate-300">{risk.recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
