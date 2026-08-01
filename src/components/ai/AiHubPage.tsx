import React, { useState } from 'react';
import { AiChatAssistant } from './AiChatAssistant';
import { AiTaskGenerator } from './AiTaskGenerator';
import { AiSprintPlanner } from './AiSprintPlanner';
import { AiMeetingSummary } from './AiMeetingSummary';
import { AiRiskAnalysis } from './AiRiskAnalysis';
import { AiProductivitySuggestions } from './AiProductivitySuggestions';
import { Sparkles, Wand2, Users, FileText, ShieldAlert, Zap } from 'lucide-react';

export const AiHubPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'chat' | 'generator' | 'planner' | 'meeting' | 'risk' | 'productivity'
  >('chat');

  const tabs = [
    { id: 'chat', label: 'AI Copilot Chat', icon: Sparkles },
    { id: 'generator', label: 'PRD Task Generator', icon: Wand2 },
    { id: 'planner', label: 'Sprint Planner', icon: Users },
    { id: 'meeting', label: 'Meeting Summarizer', icon: FileText },
    { id: 'risk', label: 'Risk Radar', icon: ShieldAlert },
    { id: 'productivity', label: 'Focus & Velocity', icon: Zap },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/90 via-slate-900 to-indigo-900/90 border border-purple-500/20 shadow-xl text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
              <span>TaskFlow AI Engine v4.2</span>
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            AI Project Management Operations
          </h2>
          <p className="text-xs text-slate-300 max-w-xl mt-1">
            Automate task breakdown, predict sprint delays, summarize meeting transcripts, and optimize developer velocity.
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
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

      {/* Tab Content View */}
      <div>
        {activeTab === 'chat' && <AiChatAssistant />}
        {activeTab === 'generator' && <AiTaskGenerator />}
        {activeTab === 'planner' && <AiSprintPlanner />}
        {activeTab === 'meeting' && <AiMeetingSummary />}
        {activeTab === 'risk' && <AiRiskAnalysis />}
        {activeTab === 'productivity' && <AiProductivitySuggestions />}
      </div>
    </div>
  );
};
