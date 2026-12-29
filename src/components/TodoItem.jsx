import { useState } from 'react';
import { validateTodoTitle } from '../utils/todoValidation';

export default function TodoItem({ todo, onToggle, onDelete, onEdit, searchQuery }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editError, setEditError] = useState('');

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
    setEditError('');
  };

  const commitEdit = () => {
    const error = validateTodoTitle(editText);
    if (error) {
      setEditError(error);
      return;
    }
    const trimmed = editText.trim();
    if (trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditError('');
      setIsEditing(false);
    }
  };

  const renderHighlightedText = (text) => {
    if (!searchQuery) return text;
    const lowerText = text.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();
    const index = lowerText.indexOf(lowerQuery);
    if (index === -1) return text;

    const before = text.slice(0, index);
    const match = text.slice(index, index + searchQuery.length);
    const after = text.slice(index + searchQuery.length);
    
    return (
      <>
        {before}
        <mark>{match}</mark>
        {after}
      </>
    );
  };

  return (
    <li className={todo.completed ? 'completed' : ''}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <div className="todo-edit-wrapper">
          <input
            type="text"
            className={`todo-edit-input ${editError ? 'is-invalid' : ''}`}
            value={editText}
            onChange={(e) => {
              setEditText(e.target.value);
              setEditError(validateTodoTitle(e.target.value));
            }}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          {editError && <span className="edit-error" role="alert">{editError}</span>}
        </div>
      ) : (
        <span onDoubleClick={handleDoubleClick}>
          {renderHighlightedText(todo.text)}
        </span>
      )}

      <button onClick={() => onDelete(todo.id)} title="Удалить">✕</button>
    </li>
  );
}