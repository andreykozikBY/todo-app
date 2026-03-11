import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import './App.css';
function App(){
const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved) : [];
});

const [filter, setFilter] = useState('all');
useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
const addTodo = (text) => {
  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
    createdAt: new Date().toISOString()
  };
  setTodos([...todos, newTodo]);
};
const toggleTodo = (id) => {
  setTodos(todos.map(todo => 
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  ));
};
const deleteTodo = (id) => {
  setTodos(todos.filter(todo => todo.id !== id));
};
return( <div className="app-container">
  <h1>Todo List</h1>
  <TodoForm className="todo-form" onAdd={addTodo} />
  <TodoFilters 
    className="todo-filters"
    filter={filter} 
    onFilterChange={setFilter} 
    todos={todos} 
  />
  <TodoList 
    className="todo-list"
    todos={todos} 
    filter={filter} 
    onToggle={toggleTodo} 
    onDelete={deleteTodo} 
  />
</div>)
}
export default App;