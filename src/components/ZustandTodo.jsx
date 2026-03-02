import React from 'react';
import { useStore } from '../zustandStore';

const ZustandTodo = () => {
  const { todos, addTodo, toggleTodo } = useStore();

  return (
    <div className="border p-4 w-64">
      <h2 className="font-bold">Zustand</h2>
      <button onClick={() => addTodo(prompt("Zustand Task:"))} className="bg-blue-500 text-white p-1">Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)} 
              className={todo.completed ? "line-through" : ""}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ZustandTodo;