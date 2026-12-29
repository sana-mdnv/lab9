const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'completed', label: 'Выполненные' },
];

export default function TodoFilters({ filter, onChange, activeCount }) {
  return (
    <div className="todo-filters">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={filter === f.key ? 'active' : ''}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
      <span className="counter">Активных: {activeCount}</span>
    </div>
  );
}