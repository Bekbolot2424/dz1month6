import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo } from '../reduxStore';

const ReduxTodo = () => {
  const todos = useSelector((state) => state.todos.value);
  const dispatch = useDispatch();

  return (
    <div className="border p-4 w-64">
      <h2 className="font-bold">Redux Toolkit</h2>
      <button onClick={() => dispatch(addTodo(prompt("Redux Task:")))} className="bg-purple-500 text-white p-1">Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => dispatch(toggleTodo(todo.id))} 
              className={todo.completed ? "line-through" : ""}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReduxTodo;