import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, CheckSquare, FolderKanban, MessageSquare, Users } from 'lucide-react';

export const RecentActivity: React.FC = () => {
  const { activities } = useApp();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Team Activity Stream
        </h3>
        <span className="text-[10px] font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
          Live Stream
        </span>
      </div>

      <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
        {activities.map((act) => (
          <div key={act.id} className="flex items-start gap-3">
            <img
              src={act.userAvatar}
              alt={act.userName}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/20 mt-0.5"
            />
            <div className="flex-1 text-xs leading-relaxed">
              <p className="text-slate-800 dark:text-slate-200">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {act.userName}
                </span>{' '}
                <span className="text-slate-500 dark:text-slate-400">{act.action}</span>{' '}
                <span className="font-semibold text-indigo-500 dark:text-indigo-400">
                  {act.target}
                </span>
              </p>
              <span className="text-[10px] text-slate-400">{act.timestamp}</span>
            </div>
            <div className="mt-1">
              {act.type === 'ai' && <Sparkles className="w-3.5 h-3.5 text-purple-400" />}
              {act.type === 'task' && <CheckSquare className="w-3.5 h-3.5 text-indigo-400" />}
              {act.type === 'project' && <FolderKanban className="w-3.5 h-3.5 text-emerald-400" />}
              {act.type === 'comment' && <MessageSquare className="w-3.5 h-3.5 text-amber-400" />}
              {act.type === 'team' && <Users className="w-3.5 h-3.5 text-sky-400" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
