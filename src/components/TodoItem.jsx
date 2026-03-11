
function TodoItem({ todo, onToggle, onDelete }) {
 return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
        <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}/>
        <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
        </span>
        <button onClick={() => onDelete(todo.id)}>×</button>
    </div>
 )
}
export default TodoItem;