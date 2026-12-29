import { useState, useRef } from 'react';
import { useTodos } from '../context/TodoContext';
import { validateTodoTitle, MAX_TODO_LENGTH } from '../utils/todoValidation';

export default function TodoForm() {
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef(null);
  const { addTodo } = useTodos();

  const error = validateTodoTitle(text);
  const isTooLong = text.length > MAX_TODO_LENGTH;
  const isNearLimit = text.length >= MAX_TODO_LENGTH - 15 && !isTooLong;
  
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);
  const describedBy = showError ? 'todo-form-error todo-form-counter' : 'todo-form-counter';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (error) {
      setHasSubmitted(true);
      inputRef.current?.focus();
      return;
    }
    addTodo(text.trim());
    setText('');
    setTouched(false);
    setHasSubmitted(false);
  };

  return (
    <form className="todo-form-wrapper" onSubmit={handleSubmit} noValidate>
      <div className="todo-form">
        <input
          ref={inputRef}
          type="text"
          className={`todo-input ${showError ? 'is-invalid' : ''}`}
          placeholder="Что нужно сделать?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-label="Текст новой задачи"
          aria-invalid={showError}
          aria-describedby={describedBy}
        />
        <button type="submit" disabled={isTooLong}>Добавить</button>
      </div>
      
      <div className="todo-form-meta">
        <span id="todo-form-error" className="form-error" role="alert">
          {showError ? error : ''}
        </span>
        <span 
          id="todo-form-counter" 
          className={`char-counter ${isNearLimit ? 'is-near' : ''} ${isTooLong ? 'is-over' : ''}`}
        >
          {text.length} / {MAX_TODO_LENGTH}
        </span>
      </div>
    </form>
  );
}