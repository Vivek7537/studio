import type { LucideIcon } from 'lucide-react';

export type UserRole = 'OWNER' | 'LEAD_DESIGNER' | 'DESIGNER';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  activeOrders: number;
  avgCompletionTime: number; // in days
};

export type OrderStatus = 'NEW' | 'ASSIGNED' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';

export type Order = {
  id: string;
  clientName: string;
  clientCountry: string;
  whatsappNumber?: string;
  notes?: string;
  orderType: 'Portrait' | 'Frame' | 'Digital Art' | 'Other';
  attachments: { url: string; name: string; hint: string }[];
  status: OrderStatus;
  assignedLeadDesignerId?: string;
  assignedDesignerId?: string;
  createdAt: Date;
  assignedAt?: Date;
  dueAt?: Date;
  completedAt?: Date;
  delayReason?: string;
  activityLog: ActivityLogEntry[];
  lastUpdatedAt: Date;
};

export type ActivityLogEntry = {
  id: string;
  timestamp: Date;
  userId: string;
  activity: string;
};

export type StatCardData = {
  title: string;
  value: string;
  icon: LucideIcon;
  change?: string;
  changeType?: 'increase' | 'decrease';
};
