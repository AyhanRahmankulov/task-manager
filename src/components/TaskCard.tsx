import { useState, type DragEvent } from 'react';
import { PRIORITY_LABELS, type Task } from '../types';

interface Props {
  task: Task;
  onUpdate: (id: string, changes: Partial<Omit<Task, 'id'>>) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onUpdate, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const handleDragStart = (e: DragEvent<HTMLElement>) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const saveTitle = () => {
    const title = draft.trim();
    if (title && title !== task.title) onUpdate(task.id, { title });
    else setDraft(task.title);
    setIsEditing(false);
  };

  return (
    <article
      className={`card card--${task.priority}`}
      draggable={!isEditing}
      onDragStart={handleDragStart}
    >
      <header className="card__header">
        <span className={`badge badge--${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
        <div className="card__actions">
          <button
            className="icon-btn"
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            title="Edit"
          >
            ✎
          </button>
          <button
            className="icon-btn icon-btn--danger"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            title="Delete"
          >
            ✕
          </button>
        </div>
      </header>

      {isEditing ? (
        <input
          className="input card__edit"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={saveTitle}
          onKeyDown={(e) => {
            if (e.key === 'Enter') saveTitle();
            if (e.key === 'Escape') {
              setDraft(task.title);
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <h3 className="card__title" onDoubleClick={() => setIsEditing(true)}>
          {task.title}
        </h3>
      )}

      {task.description && <p className="card__desc">{task.description}</p>}
      <time className="card__date" dateTime={new Date(task.createdAt).toISOString()}>
        {new Date(task.createdAt).toLocaleDateString()}
      </time>
    </article>
  );
}
