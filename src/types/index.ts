export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done';
export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'at_risk';
export type Role = 'owner' | 'admin' | 'lead' | 'member' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  department: string;
  status: 'online' | 'offline' | 'busy' | 'away';
  tasksCompleted: number;
  tasksAssigned: number;
  productivityScore: number;
  joinedDate: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface TaskAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface Task {
  id: string;
  key: string; // e.g., TF-104
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  projectId: string;
  projectName: string;
  assigneeIds: string[];
  dueDate: string;
  estimatedHours: number;
  loggedHours: number;
  labels: string[];
  subtasks: Subtask[];
  comments: TaskComment[];
  attachments: TaskAttachment[];
  createdAt: string;
  updatedAt: string;
  aiRiskScore?: number; // 0-100
}

export interface ProjectFile {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'doc' | 'figma' | 'image' | 'code' | 'zip';
  uploadedBy: string;
  uploadedAt: string;
  version: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  category: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  targetEndDate: string;
  leadId: string;
  teamMemberIds: string[];
  taskCount: number;
  completedTaskCount: number;
  healthScore: number;
  budget: {
    allocated: number;
    spent: number;
  };
  tags: string[];
  files: ProjectFile[];
  color: string;
}

export interface ActivityItem {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'task' | 'project' | 'team' | 'ai' | 'comment';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'mention' | 'assign' | 'alert' | 'ai';
  link?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
  actions?: {
    label: string;
    type: 'create_tasks' | 'apply_plan' | 'export_summary';
    payload?: any;
  }[];
}

export interface AnalyticsData {
  velocity: { sprint: string; completed: number; planned: number }[];
  taskDistribution: { name: string; value: number; color: string }[];
  completionRates: { date: string; rate: number }[];
  teamContributions: { member: string; completed: number; inProgress: number }[];
  budgetBurndown: { month: string; budget: number; actual: number }[];
  workloadByDepartment?: { department: string; hours: number; color: string }[];
  priorityBreakdown?: { priority: string; count: number }[];
}

export interface WorkspaceSettings {
  name: string;
  logo: string;
  theme: 'light' | 'dark' | 'system';
  enableAiFeatures: boolean;
  emailNotifications: boolean;
  slackIntegration: boolean;
  githubIntegration: boolean;
  figmaIntegration: boolean;
  twoFactorAuth: boolean;
  apiKey: string;
}
