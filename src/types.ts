export interface Milestone {
  id: string;
  title: string;
  isCompleted: boolean;
}

export type Priority = 'low' | 'medium' | 'high';

export type ColumnId = 'planning' | 'in-progress' | 'review' | 'achieved';

export interface Goal {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string; // YYYY-MM-DD format
  columnId: ColumnId;
  milestones: Milestone[];
  createdAt: number;
}

export interface Column {
  id: ColumnId;
  title: string;
}
