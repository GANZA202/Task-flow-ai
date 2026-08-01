import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/landing/LandingPage';
import { AuthPage } from './components/auth/AuthPage';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { CommandPalette } from './components/common/CommandPalette';
import { ToastContainer } from './components/common/Toast';
import { DashboardHome } from './components/dashboard/DashboardHome';
import { ProjectList } from './components/projects/ProjectList';
import { ProjectDetail } from './components/projects/ProjectDetail';
import { TaskList } from './components/tasks/TaskList';
import { TaskDetailDrawer } from './components/tasks/TaskDetailDrawer';
import { CreateProjectModal } from './components/projects/CreateProjectModal';
import { CreateTaskModal } from './components/tasks/CreateTaskModal';
import { TeamMembers } from './components/team/TeamMembers';
import { AiHubPage } from './components/ai/AiHubPage';
import { AnalyticsPage } from './components/analytics/AnalyticsPage';
import { SettingsPage } from './components/settings/SettingsPage';

const MainAppContent: React.FC = () => {
  const { currentView, activeTab } = useApp();

  if (currentView === 'landing') {
    return <LandingPage />;
  }

  if (currentView === 'auth') {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-slate-100 font-sans flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <Header />

        {/* View Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeTab === 'dashboard' && <DashboardHome />}
            {activeTab === 'projects' && <ProjectList />}
            {activeTab === 'project-detail' && <ProjectDetail />}
            {activeTab === 'tasks' && <TaskList />}
            {activeTab === 'team' && <TeamMembers />}
            {activeTab === 'ai' && <AiHubPage />}
            {activeTab === 'analytics' && <AnalyticsPage />}
            {activeTab === 'settings' && <SettingsPage />}
          </div>
        </main>
      </div>

      {/* Modals & Drawers */}
      <CreateProjectModal />
      <CreateTaskModal />
      <TaskDetailDrawer />
      <CommandPalette />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <MainAppContent />
      </AppProvider>
    </ThemeProvider>
  );
}
