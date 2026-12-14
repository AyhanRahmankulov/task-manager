import { useState, type FormEvent } from 'react';
import { PRIORITY_LABELS, type Priority } from '../types';

interface Props {
  onAdd: (title: string, description: string, priority: Priority) => void;
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Enter a task title');
      return;
    }
    onAdd(title, description, priority);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          className="input"
          placeholder="What needs to be done?"
          value={title}
          maxLength={80}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <select
          className="input input--select"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          aria-label="Priority"
        >
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
            <option key={p} value={p}>
              {PRIORITY_LABELS[p]} priority
            </option>
          ))}
        </select>
        <button className="btn btn--primary" type="submit">
          Add task
        </button>
      </div>
      <textarea
        className="input input--textarea"
        placeholder="Description (optional)"
        value={description}
        maxLength={300}
        rows={2}
        onChange={(e) => setDescription(e.target.value)}
      />
      {error && <p className="task-form__error">{error}</p>}
    </form>
  );
}
