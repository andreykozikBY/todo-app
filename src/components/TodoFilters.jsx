function TodoFilters({ filter,onFilterChange, todos }) {
  
     const completedCount = todos.filter(t => t.completed).length;
    return(
        <div className="todo-filters">
            <div className="filter-buttons">
        <button 
            onClick={() => onFilterChange('all')}
            style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
        Все
        </button>

        <button 
             onClick={() => onFilterChange('active')}
            style={{ fontWeight: filter === 'active' ? 'bold' : 'normal' }}
        >
        Активные
        </button>

        <button 
            onClick={() => onFilterChange('completed')}
            style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
        >
         Завершённые
        </button>
        </div>
        <span className="completed-count">{completedCount} завершено</span>
        </div>
    )
}
export default TodoFilters