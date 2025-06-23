'use client';

import { useState } from 'react';
import { Task, Quadrant as QuadrantType } from '@/types/task';
import { QuadrantConfig } from '@/types/task';
import { TaskCard } from './task-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuadrantProps {
  config: QuadrantConfig;
  tasks: Task[];
  onTaskEdit: (task: Task) => void;
  onTaskDelete: (id: string) => void;
  onTaskStatusChange: (id: string, status: any) => void;
  onTaskDrop: (taskId: string, quadrant: QuadrantType) => void;
  onAddTask: (quadrant: QuadrantType) => void;
}

export function Quadrant({
  config,
  tasks,
  onTaskEdit,
  onTaskDelete,
  onTaskStatusChange,
  onTaskDrop,
  onAddTask
}: QuadrantProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && taskId !== draggedTaskId) {
      onTaskDrop(taskId, config.id);
    }
    setDraggedTaskId(null);
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTaskId(taskId);
  };

  return (
    <div
      className={cn(
        'flex flex-col min-h-[400px] lg:min-h-[500px] p-3 lg:p-4 rounded-lg border-2 transition-all duration-200',
        config.bgColor,
        config.borderColor,
        isDragOver && 'border-dashed border-primary bg-primary/5 scale-[1.02]'
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Compact Header */}
      <div className="mb-3 space-y-1">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h2 className={cn('text-base lg:text-lg font-semibold truncate', config.color)}>
              {config.title}
            </h2>
            <p className={cn('text-xs lg:text-sm font-medium truncate', config.color)}>
              {config.subtitle}
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onAddTask(config.id)}
            className={cn(
              'h-7 w-7 p-0 border flex-shrink-0 ml-2',
              config.borderColor.replace('hover:', ''),
              config.color
            )}
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="sr-only">Add task to {config.title}</span>
          </Button>
        </div>
        
        {/* Task Count */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500 truncate">
            {config.description}
          </p>
          <span className="text-xs text-gray-500 font-medium flex-shrink-0 ml-2">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Tasks Container */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center text-gray-500">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
              <Plus className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-sm font-medium">No tasks</p>
            <p className="text-xs mt-1">Drag tasks here or click + to add</p>
          </div>
        ) : (
          <div className="grid gap-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                onDragStart={() => handleDragStart(task.id)}
                className="group"
              >
                <TaskCard
                  task={task}
                  onEdit={onTaskEdit}
                  onDelete={onTaskDelete}
                  onStatusChange={onTaskStatusChange}
                  isDragging={draggedTaskId === task.id}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drop Zone Indicator */}
      {isDragOver && (
        <div className="mt-3 p-3 border-2 border-dashed border-primary rounded-lg bg-primary/5 text-center">
          <p className="text-sm text-primary font-medium">
            Drop task here to move to {config.title}
          </p>
        </div>
      )}
    </div>
  );
}