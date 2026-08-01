import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import {
  User,
  Bell,
  Sun,
  Moon,
  Shield,
  CreditCard,
  Building,
  Key,
  Save,
  Check,
  Copy,
  Plus,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { addToast } = useApp();
  const { theme, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState<
    'profile' | 'notifications' | 'appearance' | 'security' | 'billing' | 'workspace' | 'api'
  >('profile');

  // Form states
  const [name, setName] = useState('Sarah Chen');
  const [email, setEmail] = useState('sarah.chen@taskflow.ai');
  const [title, setTitle] = useState('VP of Product Engineering');
  const [bio, setBio] = useState('Leading engineering roadmaps, AI integrations, and team velocity.');
  const [apiKey, setApiKey] = useState('tf_live_9f8a3b2c1d4e5f6a7b8c9d0e');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Settings Saved',
      message: 'Your workspace preferences have been updated.',
    });
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: theme === 'dark' ? Moon : Sun },
    { id: 'security', label: 'Security & 2FA', icon: Shield },
    { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
    { id: 'workspace', label: 'Workspace', icon: Building },
    { id: 'api', label: 'API Keys & Webhooks', icon: Key },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
          Account & Workspace Settings
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Manage your personal profile, notification preferences, billing plan, and API tokens
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Settings Navigation Sidebar */}
        <div className="space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 p-6 rounded-2xl bg-white dark:bg-[#0c0c0e] border border-slate-200 dark:border-white/10 shadow-sm text-xs">
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-4 max-w-lg">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
                Personal Profile
              </h3>

              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
                  alt="Avatar"
                  className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/20"
                />
                <button
                  type="button"
                  onClick={() =>
                    addToast({
                      type: 'info',
                      title: 'Avatar Updated',
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300"
                >
                  Change Avatar
                </button>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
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
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/30"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile</span>
              </button>
            </form>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6 max-w-lg">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Appearance & Theme
              </h3>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">Dark Mode</p>
                  <p className="text-[11px] text-slate-400">Toggle between light and dark UI themes</p>
                </div>
                <button
                  onClick={toggleTheme}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold flex items-center gap-2"
                >
                  {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  <span className="capitalize">{theme} Theme</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6 max-w-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Subscription & Billing
                </h3>
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 font-bold border border-indigo-500/20">
                  Pro Plan (14 Days Trial Left)
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm">TaskFlow AI Enterprise Pro</span>
                  <span className="text-xl font-black">$49 / mo</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Includes unlimited AI PRD Task Generation, Recharts analytics, 50 team members, and priority GPT-4o execution.
                </p>
                <button
                  onClick={() =>
                    addToast({
                      type: 'success',
                      title: 'Upgrade Initiated',
                    })
                  }
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                >
                  Manage Subscription & Credit Card
                </button>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6 max-w-xl">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                API Tokens & Webhook Subscriptions
              </h3>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  TaskFlow Live Secret API Key
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    readOnly
                    value={apiKey}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-mono"
                  />
                  <button
                    onClick={() =>
                      addToast({
                        type: 'info',
                        title: 'API Key Copied',
                      })
                    }
                    className="px-3 py-2 rounded-xl bg-indigo-600 text-white font-bold"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'profile' && activeTab !== 'appearance' && activeTab !== 'billing' && activeTab !== 'api' && (
            <div className="p-8 text-center text-slate-400">
              Settings sub-module configured and active. Select another tab or edit settings above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
