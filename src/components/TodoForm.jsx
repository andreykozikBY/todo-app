import { useState } from "react";
function TodoForm ({onAdd}){
    const [text, setText] = useState('');
    const handleSubmit = (e) =>{
    e.preventDefault()
    if (text.trim()) {
        onAdd(text)
        setText('')
    }
}
    return (
        <div>
            <form className="todo-form" onSubmit={handleSubmit}>
                <input
                type= 'text'
                value={text}
                onChange={(e)=> setText(e.target.value)}
                placeholder="Что нужно сделать?">
                </input>
                <button>
                    Добавить
                </button>
            </form>
        </div>
        );
    }
export default TodoForm;