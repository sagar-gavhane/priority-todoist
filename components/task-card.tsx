'use client';

import { useState } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreVertical, Clock, Calendar, Edit2, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  isDragging?: boolean;
}

const STATUS_COLORS = {
  [TaskStatus.PENDING]: 'bg-amber-50 text-amber-700 border-amber-200',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-50 text-blue-700 border-blue-200',
  [TaskStatus.COMPLETED]: 'bg-emerald-50 text-emerald-700 border-emerald-200'
};

const STATUS_LABELS = {
  [TaskStatus.PENDING]: 'Pending',
  [TaskStatus.IN_PROGRESS]: 'In Progress',
  [TaskStatus.COMPLETED]: 'Completed'
};

const STATUS_DOTS = {
  [TaskStatus.PENDING]: 'bg-amber-400',
  [TaskStatus.IN_PROGRESS]: 'bg-blue-400',
  [TaskStatus.COMPLETED]: 'bg-emerald-400'
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange, isDragging }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays > 0 && diffDays <= 7) return `${diffDays}d`;
    if (diffDays < 0 && diffDays >= -7) return `${Math.abs(diffDays)}d ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? '2-digit' : undefined
    });
  };

  const formatCreatedDate = (date: Date) => {
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    
    if (diffMinutes < 60) return `${diffMinutes}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = task.dueDate && task.dueDate < new Date() && task.status !== TaskStatus.COMPLETED;
  const hasDescription = task.description && task.description.trim().length > 0;

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      className={cn(
        'cursor-move transition-all duration-200 hover:shadow-sm group',
        'border border-gray-200 hover:border-gray-300',
        isDragging && 'opacity-50 scale-95 rotate-2',
        task.status === TaskStatus.COMPLETED && 'opacity-80',
        isOverdue && 'border-red-200 bg-red-50/30'
      )}
    >
      <CardContent className="p-3 space-y-2">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-2 min-h-[20px]">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {/* Status Dot */}
            <div className={cn(
              'w-2 h-2 rounded-full flex-shrink-0',
              STATUS_DOTS[task.status]
            )} />
            
            {/* Title */}
            <h3 className={cn(
              'font-medium text-sm leading-tight truncate flex-1',
              task.status === TaskStatus.COMPLETED && 'line-through text-gray-500'
            )}>
              {task.title}
            </h3>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {hasDescription && (
              <Button
                variant="ghost"
                size="sm"
                className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                }}
              >
                {isExpanded ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
                <span className="sr-only">Toggle description</span>
              </Button>
            )}
            
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-3 w-3" />
                  <span className="sr-only">Task options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuItem onClick={() => onEdit(task)} className="text-xs">
                  <Edit2 className="mr-2 h-3 w-3" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {Object.values(TaskStatus).map((status) => (
                  <DropdownMenuItem
                    key={status}
                    onClick={() => onStatusChange(task.id, status)}
                    className={cn('text-xs', task.status === status && 'bg-accent')}
                  >
                    <div className={cn('mr-2 h-2 w-2 rounded-full', STATUS_DOTS[status])} />
                    {STATUS_LABELS[status]}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => onDelete(task.id)}
                  className="text-destructive focus:text-destructive text-xs"
                >
                  <Trash2 className="mr-2 h-3 w-3" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Expanded Description */}
        {isExpanded && hasDescription && (
          <div className="pt-1 border-t border-gray-100">
            <p className="text-xs text-gray-600 leading-relaxed">
              {task.description}
            </p>
          </div>
        )}

        {/* Footer Row */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-3">
            {/* Due Date */}
            {task.dueDate && (
              <div className={cn(
                'flex items-center gap-1',
                isOverdue && 'text-red-600 font-medium'
              )}>
                <Calendar className="h-3 w-3" />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
            
            {/* Created Date */}
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{formatCreatedDate(task.createdAt)}</span>
            </div>
          </div>

          {/* Status Badge - Mobile Only */}
          <div className="sm:hidden">
            <Badge 
              variant="outline" 
              className={cn('text-xs px-1.5 py-0.5 h-5', STATUS_COLORS[task.status])}
            >
              {STATUS_LABELS[task.status].charAt(0)}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}