import { useMemo, useState } from 'react';
import { TaskForm } from './components/TaskForm';
import { FiltersBar } from './components/FiltersBar';
import { Column } from './components/Column';
import { useTasks } from './hooks/useTasks';
import { COLUMNS, type Filters } from './types';

export default function App() {
  const { tasks, addTask, updateTask, moveTask, deleteTask, clearDone } = useTasks();
  const [filters, setFilters] = useState<Filters>({ query: '', priority: 'all' });

  const visibleTasks = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return tasks.filter((t) => {
      const matchesQuery =
        !query ||
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query);
      const matchesPriority = filters.priority === 'all' || t.priority === filters.priority;
      return matchesQuery && matchesPriority;
    });
  }, [tasks, filters]);

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const progress = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <h1>Task Manager</h1>
          <p className="app__subtitle">
            {tasks.length} tasks · {progress}% done
          </p>
        </div>
        <div className="progress" aria-label={`${progress}% done`}>
          <div className="progress__bar" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <TaskForm onAdd={addTask} />
      <FiltersBar
        filters={filters}
        onChange={setFilters}
        onClearDone={clearDone}
        doneCount={doneCount}
      />

      <main className="board">
        {COLUMNS.map((col) => (
          <Column
            key={col.status}
            status={col.status}
            title={col.title}
            tasks={visibleTasks.filter((t) => t.status === col.status)}
            onMove={moveTask}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        ))}
      </main>

      <footer className="app__footer">
        Drag cards between columns · double-click a title to edit · data is saved in your browser
      </footer>
    </div>
  );
}
