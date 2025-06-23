'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, Quadrant, TaskStatus } from '@/types/task';
import { TaskStorage } from '@/lib/task-storage';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(() => {
    try {
      setLoading(true);
      setError(null);
      const loadedTasks = TaskStorage.getTasks();
      setTasks(loadedTasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const addTask = useCallback((taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTask = TaskStorage.addTask(taskData);
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add task');
      throw err;
    }
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    try {
      const updatedTask = TaskStorage.updateTask(id, updates);
      if (updatedTask) {
        setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
        return updatedTask;
      }
      throw new Error('Task not found');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
      throw err;
    }
  }, []);

  const deleteTask = useCallback((id: string) => {
    try {
      const success = TaskStorage.deleteTask(id);
      if (success) {
        setTasks(prev => prev.filter(task => task.id !== id));
      } else {
        throw new Error('Task not found');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      throw err;
    }
  }, []);

  const moveTask = useCallback((id: string, newQuadrant: Quadrant) => {
    try {
      const movedTask = TaskStorage.moveTask(id, newQuadrant);
      if (movedTask) {
        setTasks(prev => prev.map(task => task.id === id ? movedTask : task));
        return movedTask;
      }
      throw new Error('Task not found');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to move task');
      throw err;
    }
  }, []);

  const getTasksByQuadrant = useCallback((quadrant: Quadrant) => {
    return tasks.filter(task => task.quadrant === quadrant);
  }, [tasks]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    getTasksByQuadrant,
    clearError,
    reload: loadTasks
  };
}