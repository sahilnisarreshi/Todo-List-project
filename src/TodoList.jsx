import { useState } from "react";

export default function TodoList(){
    let [todos,setTodo] = useState(["sample task"]);
    let [newTodo,setNewTodo] = useState("");

    let addNewTask=()=>{
        setTodo([...todos ,newTodo]);
        setNewTodo([""])
    }

    let updateTodoVlue = (event)=>{
        setNewTodo(event.target.value);
    }
    return(
        <div>
            <input placeholder="add a text" value={newTodo} onChange={updateTodoVlue} />
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br /><br /><br /><br /><br />
                <hr />
            <h4>Tasks Todo List</h4>
            <ul>
                {
                    todos.map((todo)=>(
                        <li>{todo}</li>
                    ))}
            </ul>

        </div>
    );
}