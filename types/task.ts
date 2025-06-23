export interface Task {
  id: string;
  title: string;
  description?: string;
  quadrant: Quadrant;
  status: TaskStatus;
  createdAt: Date;
  dueDate?: Date;
  updatedAt: Date;
}

export enum Quadrant {
  DO_FIRST = 'do-first',        // Urgent & Important
  SCHEDULE = 'schedule',        // Not Urgent & Important  
  DELEGATE = 'delegate',        // Urgent & Not Important
  DELETE = 'delete'             // Not Urgent & Not Important
}

export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in-progress',
  COMPLETED = 'completed'
}

export interface QuadrantConfig {
  id: Quadrant;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
  urgent: boolean;
  important: boolean;
}