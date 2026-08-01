import React from 'react';
import { StatsGrid } from './StatsGrid';
import { QuickActions } from './QuickActions';
import { TasksOverview } from './TasksOverview';
import { RecentActivity } from './RecentActivity';
import { CalendarWidget } from './CalendarWidget';
import { useApp } from '../../context/AppContext';
import { Sparkles, ArrowRight, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { mockAnalyticsData } from '../../data/mockData';

export const DashboardHome: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-900/90 via-slate-900 to-purple-900/90 border border-indigo-500/20 shadow-xl text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Sprint 14 Active
            </span>
            <span className="text-xs text-slate-400">• Ends in 4 days</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            Welcome back, Sarah! 👋
          </h2>
          <p className="text-xs text-slate-300 max-w-xl mt-1">
            TaskFlow AI models predict a <span className="text-emerald-400 font-bold">94% velocity completion</span> for this sprint. All 5 engineering tracks are green.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('ai')}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
          <span>Launch AI Sprint Planner</span>
        </button>
      </div>

      {/* Stats Cards */}
      <StatsGrid />

      {/* Quick Actions Triggers */}
      <QuickActions />

      {/* Main Grid: Tasks Overview + Recharts Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TasksOverview />

          {/* Recharts Sprint Velocity Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Sprint Velocity Trend
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Planned vs Completed Story Points across Sprint 10–15
                </p>
              </div>
              <button
                onClick={() => setActiveTab('analytics')}
                className="text-xs font-semibold text-indigo-500 hover:underline flex items-center gap-1"
              >
                <span>Full Analytics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockAnalyticsData.velocity}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="sprint"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                  />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '12px',
                      color: '#f8fafc',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="completed"
                    stroke="#6366f1"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorCompleted)"
                    name="Completed Points"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Calendar + Recent Activity */}
        <div className="space-y-6">
          <CalendarWidget />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};
