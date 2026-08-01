import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { User, Role } from '../../types';
import { InviteMemberModal } from './InviteMemberModal';
import { MemberProfileModal } from './MemberProfileModal';
import {
  Users,
  UserPlus,
  Search,
  Sparkles,
  ShieldCheck,
  Mail,
  MoreVertical,
} from 'lucide-react';

export const TeamMembers: React.FC = () => {
  const { users, setIsInviteMemberOpen, tasks } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | Role>('all');
  const [selectedUserForModal, setSelectedUserForModal] = useState<User | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
            Team Members Directory
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage workspace members, assign RBAC permissions, and track productivity
          </p>
        </div>

        <button
          onClick={() => setIsInviteMemberOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <UserPlus className="w-4 h-4" />
          <span>Invite Member</span>
        </button>
      </div>

      {/* Toolbar Search & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {(['all', 'admin', 'lead', 'member', 'viewer'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors ${
                roleFilter === r
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Team Member Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => {
          const userTasks = tasks.filter((t) => t.assigneeIds.includes(user.id));
          const completedTasks = userTasks.filter((t) => t.status === 'done');

          return (
            <div
              key={user.id}
              onClick={() => setSelectedUserForModal(user)}
              className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/40 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800"
                    />
                    <span
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 ${
                        user.status === 'online'
                          ? 'bg-emerald-500'
                          : user.status === 'busy'
                          ? 'bg-amber-500'
                          : 'bg-slate-400'
                      }`}
                      title={`Status: ${user.status}`}
                    />
                  </div>

                  <Badge type="role" value={user.role} />
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-500 transition-colors">
                  {user.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user.department}</p>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">{user.email}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>Active Tasks</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {completedTasks.length} / {userTasks.length} Done
                  </span>
                </div>

                <div className="flex justify-between items-center pt-1">
                  <span className="text-[11px] font-semibold text-indigo-500 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Score: {user.performanceScore || 95}%</span>
                  </span>

                  <span className="text-xs font-bold text-indigo-500 hover:underline">
                    View Profile →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Invite Modal */}
      <InviteMemberModal />

      {/* Member Profile Modal */}
      <MemberProfileModal
        user={selectedUserForModal}
        isOpen={Boolean(selectedUserForModal)}
        onClose={() => setSelectedUserForModal(null)}
      />
    </div>
  );
};
