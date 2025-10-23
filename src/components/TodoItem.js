import React from 'react';

function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
      {todo.title}
      <button onClick={() => toggleComplete(todo.id)}>
        {todo.completed ? 'Annuler' : 'Compléter'}
      </button>
      <button onClick={() => deleteTodo(todo.id)}>Supprimer</button>
    </li>
  );
}

export default TodoItem;


