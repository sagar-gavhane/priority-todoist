import { Quadrant, QuadrantConfig } from '@/types/task';

export const QUADRANT_CONFIGS: Record<Quadrant, QuadrantConfig> = {
  [Quadrant.DO_FIRST]: {
    id: Quadrant.DO_FIRST,
    title: 'Do First',
    subtitle: 'Urgent & Important',
    description: 'Critical tasks that need immediate attention',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200 hover:border-red-300',
    urgent: true,
    important: true
  },
  [Quadrant.SCHEDULE]: {
    id: Quadrant.SCHEDULE,
    title: 'Schedule',
    subtitle: 'Not Urgent & Important',
    description: 'Important tasks to plan and schedule',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200 hover:border-blue-300',
    urgent: false,
    important: true
  },
  [Quadrant.DELEGATE]: {
    id: Quadrant.DELEGATE,
    title: 'Delegate',
    subtitle: 'Urgent & Not Important',
    description: 'Tasks that can be delegated to others',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200 hover:border-orange-300',
    urgent: true,
    important: false
  },
  [Quadrant.DELETE]: {
    id: Quadrant.DELETE,
    title: 'Delete',
    subtitle: 'Not Urgent & Not Important',
    description: 'Tasks to eliminate or minimize',
    color: 'text-gray-700',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200 hover:border-gray-300',
    urgent: false,
    important: false
  }
};