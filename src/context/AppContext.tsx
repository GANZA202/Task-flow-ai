import React, { createContext, useContext, useState } from 'react';
import {
  Project,
  Task,
  User,
  ActivityItem,
  NotificationItem,
  WorkspaceSettings,
  Priority,
  TaskStatus,
} from '../types';
import {
  mockProjects,
  mockTasks,
  mockUsers,
  mockActivities,
  mockNotifications,
  initialWorkspaceSettings,
} from '../data/mockData';

export type MainView = 'landing' | 'auth' | 'app';
export type AuthPage = 'login' | 'register' | 'forgot' | 'reset' | 'otp';
export type AppTab =
  | 'dashboard'
  | 'projects'
  | 'project-detail'
  | 'tasks'
  | 'team'
  | 'ai'
  | 'analytics'
  | 'settings';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message?: string;
}

interface AppContextType {
  // Navigation
  currentView: MainView;
  setCurrentView: (view: MainView) => void;
  authPage: AuthPage;
  setAuthPage: (page: AuthPage) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;

  // Selected entities
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  selectedTaskId: string | null;
  setSelectedTaskId: (id: string | null) => void;

  // Modals state
  isTaskDetailOpen: boolean;
  setIsTaskDetailOpen: (open: boolean) => void;
  isCreateTaskOpen: boolean;
  setIsCreateTaskOpen: (open: boolean) => void;
  isCreateProjectOpen: boolean;
  setIsCreateProjectOpen: (open: boolean) => void;
  isInviteMemberOpen: boolean;
  setIsInviteMemberOpen: (open: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;

  // Data
  projects: Project[];
  tasks: Task[];
  users: User[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  settings: WorkspaceSettings;
  toasts: ToastMessage[];

  // Actions
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  createProject: (project: Omit<Project, 'id' | 'completedTaskCount' | 'healthScore' | 'files'>) => void;
  updateProjectStatus: (id: string, status: Project['status']) => void;
  createTask: (task: Omit<Task, 'id' | 'key' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'>) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  updateTaskPriority: (id: string, priority: Priority) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  addComment: (taskId: string, content: string) => void;
  inviteUser: (name: string, email: string, role: User['role'], department: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  updateSettings: (newSettings: Partial<WorkspaceSettings>) => void;
  
  // Helpers
  selectedProject: Project | undefined;
  selectedTask: Task | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // View states
  const [currentView, setCurrentView] = useState<MainView>('app');
  const [authPage, setAuthPage] = useState<AuthPage>('login');
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');

  // Selected items
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>('p-1');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Modals
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [isInviteMemberOpen, setIsInviteMemberOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Data lists
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [activities, setActivities] = useState<ActivityItem[]>(mockActivities);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [settings, setSettings] = useState<WorkspaceSettings>(initialWorkspaceSettings);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Toast handler
  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast = { ...toast, id };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Projects CRUD
  const createProject = (newProj: Omit<Project, 'id' | 'completedTaskCount' | 'healthScore' | 'files'>) => {
    const id = `p-${projects.length + 1}`;
    const project: Project = {
      ...newProj,
      id,
      completedTaskCount: 0,
      healthScore: 100,
      files: [],
    };
    setProjects((prev) => [project, ...prev]);
    setSelectedProjectId(id);

    // Record activity
    const activity: ActivityItem = {
      id: `act-${Date.now()}`,
      userId: 'u-1',
      userName: 'Sarah Chen',
      userAvatar: users[0].avatar,
      action: 'created new project',
      target: project.name,
      timestamp: 'Just now',
      type: 'project',
    };
    setActivities((prev) => [activity, ...prev]);

    addToast({
      type: 'success',
      title: 'Project Created',
      message: `${project.name} is ready for action!`,
    });
  };

  const updateProjectStatus = (id: string, status: Project['status']) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
    addToast({
      type: 'info',
      title: 'Project Updated',
      message: `Status changed to ${status.replace('_', ' ')}`,
    });
  };

  // Tasks CRUD
  const createTask = (newTaskData: Omit<Task, 'id' | 'key' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'>) => {
    const id = `t-${tasks.length + 1}`;
    const key = `TF-${100 + tasks.length + 1}`;
    const task: Task = {
      ...newTaskData,
      id,
      key,
      comments: [],
      attachments: [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      aiRiskScore: Math.floor(Math.random() * 25),
    };

    setTasks((prev) => [task, ...prev]);

    // Update project stats
    setProjects((prev) =>
      prev.map((p) =>
        p.id === task.projectId ? { ...p, taskCount: p.taskCount + 1 } : p
      )
    );

    // Record activity
    const activity: ActivityItem = {
      id: `act-${Date.now()}`,
      userId: 'u-1',
      userName: 'Sarah Chen',
      userAvatar: users[0].avatar,
      action: 'created task',
      target: `${key}: ${task.title}`,
      timestamp: 'Just now',
      type: 'task',
    };
    setActivities((prev) => [activity, ...prev]);

    addToast({
      type: 'success',
      title: 'Task Created',
      message: `${key} added to ${task.projectName}`,
    });
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const isDoneNow = status === 'done';
          const wasDoneBefore = t.status === 'done';

          // Update project count
          if (isDoneNow && !wasDoneBefore) {
            setProjects((projs) =>
              projs.map((p) =>
                p.id === t.projectId
                  ? {
                      ...p,
                      completedTaskCount: p.completedTaskCount + 1,
                      progress: Math.min(
                        100,
                        Math.round(((p.completedTaskCount + 1) / p.taskCount) * 100)
                      ),
                    }
                  : p
              )
            );
          }

          return {
            ...t,
            status,
            updatedAt: new Date().toISOString().split('T')[0],
          };
        }
        return t;
      })
    );
  };

  const updateTaskPriority = (id: string, priority: Priority) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, priority } : t))
    );
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const updatedSubtasks = t.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          return { ...t, subtasks: updatedSubtasks };
        }
        return t;
      })
    );
  };

  const addComment = (taskId: string, content: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const newComment = {
            id: `c-${Date.now()}`,
            authorId: 'u-1',
            authorName: 'Sarah Chen',
            authorAvatar: users[0].avatar,
            content,
            createdAt: 'Just now',
          };
          return { ...t, comments: [...t.comments, newComment] };
        }
        return t;
      })
    );
    addToast({
      type: 'info',
      title: 'Comment Posted',
    });
  };

  // Team CRUD
  const inviteUser = (
    name: string,
    email: string,
    role: User['role'],
    department: string
  ) => {
    const newUser: User = {
      id: `u-${users.length + 1}`,
      name,
      email,
      avatar: `https://images.unsplash.com/photo-${1530000000000 + users.length}?w=150&auto=format&fit=crop&q=80`,
      role,
      department,
      status: 'offline',
      tasksCompleted: 0,
      tasksAssigned: 0,
      productivityScore: 100,
      joinedDate: 'Just now',
    };
    setUsers((prev) => [...prev, newUser]);
    addToast({
      type: 'success',
      title: 'Invitation Sent',
      message: `Invited ${email} as ${role}`,
    });
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const clearAllNotifications = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast({
      type: 'info',
      title: 'Notifications Cleared',
    });
  };

  // Settings
  const updateSettings = (newSettings: Partial<WorkspaceSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    addToast({
      type: 'success',
      title: 'Settings Saved',
    });
  };

  // Derived selections
  const selectedProject = projects.find((p) => p.id === selectedProjectId);
  const selectedTask = tasks.find((t) => t.id === selectedTaskId);

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        authPage,
        setAuthPage,
        activeTab,
        setActiveTab,
        selectedProjectId,
        setSelectedProjectId,
        selectedTaskId,
        setSelectedTaskId,
        isTaskDetailOpen,
        setIsTaskDetailOpen,
        isCreateTaskOpen,
        setIsCreateTaskOpen,
        isCreateProjectOpen,
        setIsCreateProjectOpen,
        isInviteMemberOpen,
        setIsInviteMemberOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        projects,
        tasks,
        users,
        activities,
        notifications,
        settings,
        toasts,
        addToast,
        removeToast,
        createProject,
        updateProjectStatus,
        createTask,
        updateTaskStatus,
        updateTaskPriority,
        toggleSubtask,
        addComment,
        inviteUser,
        markNotificationRead,
        clearAllNotifications,
        updateSettings,
        selectedProject,
        selectedTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
