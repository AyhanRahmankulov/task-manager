import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Priority, Status, Task } from '../types';

const DEMO_TASKS: Task[] = [
  {
    id: 'demo-1',
    title: 'Set up the project',
    description: 'Vite + React + TypeScript',
    priority: 'medium',
    status: 'done',
    createdAt: Date.now() - 3 * 86_400_000,
  },
  {
    id: 'demo-2',
    title: 'Drag and drop between columns',
    description: 'Native HTML5 Drag and Drop API, no libraries',
    priority: 'high',
    status: 'in-progress',
    createdAt: Date.now() - 86_400_000,
  },
  {
    id: 'demo-3',
    title: 'Add due dates to tasks',
    description: '',
    priority: 'low',
    status: 'todo',
    createdAt: Date.now(),
  },
];

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('task-manager:tasks', DEMO_TASKS);

  const addTask = useCallback(
    (title: string, description: string, priority: Priority) => {
      const task: Task = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        priority,
        status: 'todo',
        createdAt: Date.now(),
      };
      setTasks((prev) => [task, ...prev]);
    },
    [setTasks],
  );

  const updateTask = useCallback(
    (id: string, changes: Partial<Omit<Task, 'id'>>) => {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    },
    [setTasks],
  );

  const moveTask = useCallback(
    (id: string, status: Status) => updateTask(id, { status }),
    [updateTask],
  );

  const deleteTask = useCallback(
    (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id)),
    [setTasks],
  );

  const clearDone = useCallback(
    () => setTasks((prev) => prev.filter((t) => t.status !== 'done')),
    [setTasks],
  );

  return { tasks, addTask, updateTask, moveTask, deleteTask, clearDone };
}
