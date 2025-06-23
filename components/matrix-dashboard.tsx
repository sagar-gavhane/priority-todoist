'use client';

import { useState } from 'react';
import { Task, Quadrant, TaskStatus } from '@/types/task';
import { QUADRANT_CONFIGS } from '@/lib/quadrant-config';
import { useTasks } from '@/hooks/use-tasks';
import { Quadrant as QuadrantComponent } from './quadrant';
import { TaskForm } from './task-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Search, Filter, RefreshCw, Grid3X3, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MatrixDashboard() {
  const {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByQuadrant,
    clearError,
    reload
  } = useTasks();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [formQuadrant, setFormQuadrant] = useState<Quadrant>();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('compact');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = !searchQuery || 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getFilteredTasksByQuadrant = (quadrant: Quadrant) => {
    return filteredTasks.filter(task => task.quadrant === quadrant);
  };

  const handleTaskSubmit = async (taskData: any) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
        setEditingTask(null);
      } else {
        await addTask(taskData);
      }
      setIsFormOpen(false);
      setFormQuadrant(undefined);
    } catch (error) {
      // Error is handled by the hook
    }
  };

  const handleTaskEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleTaskDelete = async (taskId: string) => {
    try {
      await deleteTask(taskId);
    } catch (error) {
      // Error is handled by the hook
    }
  };

  const handleTaskStatusChange = async (taskId: string, status: TaskStatus) => {
    try {
      await updateTask(taskId, { status });
    } catch (error) {
      // Error is handled by the hook
    }
  };

  const handleTaskDrop = async (taskId: string, quadrant: Quadrant) => {
    try {
      await moveTask(taskId, quadrant);
    } catch (error) {
      // Error is handled by the hook
    }
  };

  const handleAddTask = (quadrant: Quadrant) => {
    setFormQuadrant(quadrant);
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
    setFormQuadrant(undefined);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === TaskStatus.COMPLETED).length;
  const inProgressTasks = tasks.filter(task => task.status === TaskStatus.IN_PROGRESS).length;
  const overdueTasks = tasks.filter(task => 
    task.dueDate && 
    task.dueDate < new Date() && 
    task.status !== TaskStatus.COMPLETED
  ).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto text-muted-foreground" />
          <p className="text-muted-foreground">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Compact Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-3 md:gap-4">
            {/* Title Row */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold">Eisenhower Matrix</h1>
                <p className="text-sm text-muted-foreground">
                  Organize tasks by urgency and importance
                </p>
              </div>
              
              {/* Stats Badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="text-blue-700 border-blue-300 text-xs">
                  {totalTasks} Total
                </Badge>
                <Badge variant="outline" className="text-green-700 border-green-300 text-xs">
                  {completedTasks} Done
                </Badge>
                <Badge variant="outline" className="text-orange-700 border-orange-300 text-xs">
                  {inProgressTasks} Active
                </Badge>
                {overdueTasks > 0 && (
                  <Badge variant="outline" className="text-red-700 border-red-300 text-xs">
                    {overdueTasks} Overdue
                  </Badge>
                )}
              </div>
            </div>

            {/* Controls Row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-9"
                />
              </div>
              
              {/* Filters and Actions */}
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
                  <SelectTrigger className="w-32 h-9">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value={TaskStatus.PENDING}>Pending</SelectItem>
                    <SelectItem value={TaskStatus.IN_PROGRESS}>Active</SelectItem>
                    <SelectItem value={TaskStatus.COMPLETED}>Done</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setViewMode(viewMode === 'grid' ? 'compact' : 'grid')}
                  className="h-9 w-9 p-0"
                >
                  {viewMode === 'grid' ? (
                    <LayoutGrid className="h-4 w-4" />
                  ) : (
                    <Grid3X3 className="h-4 w-4" />
                  )}
                  <span className="sr-only">Toggle view mode</span>
                </Button>

                <Button onClick={() => setIsFormOpen(true)} className="gap-2 h-9">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Task</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Error Display */}
      {error && (
        <div className="container mx-auto px-4 py-3">
          <div className="bg-destructive/15 border border-destructive/20 rounded-lg p-3 flex items-center justify-between">
            <p className="text-destructive text-sm">{error}</p>
            <Button variant="ghost" size="sm" onClick={clearError}>
              Dismiss
            </Button>
          </div>
        </div>
      )}

      {/* Matrix Grid */}
      <main className="container mx-auto px-4 py-4">
        <div className={cn(
          'grid gap-4',
          viewMode === 'compact' 
            ? 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-2' 
            : 'grid-cols-1 md:grid-cols-2'
        )}>
          {Object.values(QUADRANT_CONFIGS).map((config) => (
            <QuadrantComponent
              key={config.id}
              config={config}
              tasks={getFilteredTasksByQuadrant(config.id)}
              onTaskEdit={handleTaskEdit}
              onTaskDelete={handleTaskDelete}
              onTaskStatusChange={handleTaskStatusChange}
              onTaskDrop={handleTaskDrop}
              onAddTask={handleAddTask}
            />
          ))}
        </div>
      </main>

      {/* Task Form */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleTaskSubmit}
        task={editingTask}
        initialQuadrant={formQuadrant}
      />
    </div>
  );
}