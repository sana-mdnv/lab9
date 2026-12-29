import { useRef } from 'react';

export default function TodoSearch({ value, onChange, isSearching }) {
  const inputRef = useRef(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onChange('');
    }
  };

  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input
          ref={inputRef}
          type="search"
          className="todo-search-input"
          placeholder="Поиск задач..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Поиск по задачам"
        />
        {isSearching && <span className="search-status" aria-live="polite">Поиск...</span>}
      </div>
      {value && (
        <button type="button" onClick={handleClear} className="clear-search-btn">
          Очистить
        </button>
      )}
    </div>
  );
}