import { useState, useEffect, useMemo } from 'react';
import { useTodos } from './context/TodoContext';
import { useDebounce } from './hooks/useDebounce';
import { searchTodos } from './api/todosApi';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import TodoSearch from './components/TodoSearch';

export default function App() {
  const { todos, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }

    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск задач');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  const isSearchActive = Boolean(trimmedQuery) && Boolean(debouncedQuery);

  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map((todo) => [todo.id, todo]));
    return searchResults.map((item) => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  const filteredTodos = visibleBaseTodos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <h1>📝 Todo-лист</h1>
      
      <TodoForm />
      <TodoSearch 
        value={searchQuery} 
        onChange={setSearchQuery} 
        isSearching={isSearching} 
      />
      
      <TodoFilters
        filter={filter}
        onChange={setFilter}
        activeCount={activeCount}
      />
      
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        searchError={searchError}
        isSearchActive={isSearchActive}
        filter={filter}
        totalCount={todos.length}
        searchQuery={debouncedQuery}
      />
      
      {todos.some((t) => t.completed) && (
        <button className="clear-btn" onClick={clearCompleted}>
          Очистить выполненные
        </button>
      )}
    </div>
  );
}