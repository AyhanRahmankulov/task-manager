import { useState, type DragEvent } from 'react';
import { TaskCard } from './TaskCard';
import type { Status, Task } from '../types';

interface Props {
  status: Status;
  title: string;
  tasks: Task[];
  onMove: (id: string, status: Status) => void;
  onUpdate: (id: string, changes: Partial<Omit<Task, 'id'>>) => void;
  onDelete: (id: string) => void;
}

export function Column({ status, title, tasks, onMove, onUpdate, onDelete }: Props) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLElement>) => {
    e.preventDefault(); // allow dropping
    e.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsOver(false);
    const id = e.dataTransfer.getData('text/plain');
    if (id) onMove(id, status);
  };

  return (
    <section
      className={`column ${isOver ? 'column--over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
    >
      <h2 className="column__title">
        {title} <span className="column__count">{tasks.length}</span>
      </h2>
      <div className="column__list">
        {tasks.length === 0 ? (
          <p className="column__empty">Drop tasks here</p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
          ))
        )}
      </div>
    </section>
  );
}
