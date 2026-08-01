import React from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { User } from '../../types';
import { Badge } from '../common/Badge';
import { CheckCircle2, Clock, Sparkles, Mail, Shield } from 'lucide-react';

export const MemberProfileModal: React.FC<{
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ user, isOpen, onClose }) => {
  const { tasks } = useApp();

  if (!user) return null;

  const assignedTasks = tasks.filter((t) => t.assigneeIds.includes(user.id));
  const completedTasks = assignedTasks.filter((t) => t.status === 'done');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Engineering Member Profile"
      description="Workload metrics, assigned sprint tasks, and productivity score."
      maxWidth="md"
    >
      <div className="space-y-5 text-xs">
        {/* Profile Card Header */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {user.name}
              </h3>
              <Badge type="role" value={user.role} />
            </div>
            <p className="text-slate-500 dark:text-slate-400 mt-0.5">{user.department}</p>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Stats 3 Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Assigned Tasks</span>
            <p className="text-lg font-black text-slate-900 dark:text-slate-100 mt-0.5">
              {assignedTasks.length}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Completed</span>
            <p className="text-lg font-black text-emerald-500 mt-0.5">
              {completedTasks.length}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase">AI Efficiency</span>
            <p className="text-lg font-black text-indigo-500 mt-0.5">
              {user.performanceScore || 95}%
            </p>
          </div>
        </div>

        {/* Assigned Tasks list */}
        <div>
          <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-2">
            Active Assigned Tasks ({assignedTasks.length})
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {assignedTasks.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold text-indigo-500">{t.key}</span>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{t.title}</p>
                </div>
                <Badge type="taskStatus" value={t.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
