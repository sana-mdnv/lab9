import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all: 'Задач пока нет',
  active: 'Нет активных задач',
  completed: 'Нет выполненных задач'
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, searchError, isSearchActive, filter, totalCount, searchQuery }) {
  if (searchError) {
    return <p className="empty-state error-state" role="alert">{searchError}</p>;
  }

  if (todos.length === 0) {
    if (isSearchActive) {
      return <p className="empty-state">По вашему запросу задачи не найдены</p>;
    }
    const message = totalCount === 0 ? EMPTY_MESSAGES.all : EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all;
    return <p className="empty-state">{message}</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          todo={t}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          searchQuery={searchQuery}
        />
      ))}
    </ul>
  );
}