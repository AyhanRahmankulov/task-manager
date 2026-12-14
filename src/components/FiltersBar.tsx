import { PRIORITY_LABELS, type Filters, type Priority } from '../types';

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onClearDone: () => void;
  doneCount: number;
}

export function FiltersBar({ filters, onChange, onClearDone, doneCount }: Props) {
  return (
    <div className="filters">
      <input
        className="input"
        type="search"
        placeholder="Search tasks…"
        value={filters.query}
        onChange={(e) => onChange({ ...filters, query: e.target.value })}
      />
      <div className="filters__chips" role="group" aria-label="Filter by priority">
        {(['all', ...Object.keys(PRIORITY_LABELS)] as (Priority | 'all')[]).map((p) => (
          <button
            key={p}
            className={`chip ${filters.priority === p ? 'chip--active' : ''}`}
            onClick={() => onChange({ ...filters, priority: p })}
          >
            {p === 'all' ? 'All' : PRIORITY_LABELS[p]}
          </button>
        ))}
      </div>
      <button className="btn btn--ghost" onClick={onClearDone} disabled={doneCount === 0}>
        Clear done ({doneCount})
      </button>
    </div>
  );
}
