import { useEffect, useState } from "react"
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = "todo-app-tasks";

export default function TodoList(){

  let [todos, setTodos] = useState(()=>{
    let savedTodos = localStorage.getItem(STORAGE_KEY);

    if(savedTodos){
      return JSON.parse(savedTodos);
    }

    return [{task:"sample-task", id:uuidv4(), isDone:false}]
  })
  let[newTodo, setNewTodo]= useState("");
  let completedCount = todos.filter((todo) => todo.isDone).length;
  let pendingCount = todos.length - completedCount;

  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos])

  let addNewTask=()=>{
    if(!newTodo.trim()){
      return
    }
    setTodos((prevTodos)=>{
       return [...prevTodos, { task: newTodo.trim(), id:uuidv4(), isDone:false}]
    })
    setNewTodo("")
  }

  let updateTodoValue = (event)=>{
    setNewTodo(event.target.value)
  }

  let deleteTodo = (id) =>{
    setTodos((prevTodos) =>
    prevTodos.filter((todo) => todo.id !== id)
    )
  }

  let  upperCaseAll = () =>{
    setTodos((prevTodos)=>
      prevTodos.map((todo)=>{
        return{
          ...todo, 
          task:todo.task.toUpperCase()
        }
      })
  )
  }

  let markDone = (id) =>{
    setTodos((prevTodos)=>
      prevTodos.map((todo)=>{
         if(todo.id == id){
          return{
            ...todo,
            isDone: true
          }
         }else{
          return todo
         }
      })
    )
  }

  return(
    <main className="todo-shell">
      <section className="todo-panel" aria-labelledby="todo-title">
        <div className="todo-header">
          <p className="eyebrow">Daily planner</p>
          <h1 id="todo-title">Todo App</h1>
          <p className="todo-subtitle">Add your tasks, mark them complete, and keep the day moving.</p>
        </div>

        <form className="task-form" onSubmit={(event)=>{
          event.preventDefault();
          addNewTask();
        }}>
          <input
            placeholder="Write down a task"
            value={newTodo}
            onChange={updateTodoValue}
            aria-label="New task"
          />
          <button type="submit">Add task</button>
        </form>

        <div className="stats-grid" aria-label="Todo summary">
          <div>
            <span>{todos.length}</span>
            <p>Total</p>
          </div>
          <div>
            <span>{pendingCount}</span>
            <p>Pending</p>
          </div>
          <div>
            <span>{completedCount}</span>
            <p>Done</p>
          </div>
        </div>

        <div className="list-header">
          <h2>Tasks</h2>
          <button className="secondary-button" onClick={upperCaseAll} type="button">Uppercase all</button>
        </div>

        {todos.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one above to get started.</p>
        ) : (
          <ul className="task-list">
            {
              todos.map((todo)=>
                <li className={todo.isDone ? "task-item is-done" : "task-item"} key={todo.id}>
                  <span>{todo.task}</span>
                  <div className="task-actions">
                    <button className="ghost-button" onClick={()=>markDone(todo.id)} disabled={todo.isDone} type="button">
                      {todo.isDone ? "Done" : "Mark done"}
                    </button>
                    <button className="danger-button" onClick={()=>deleteTodo(todo.id)} type="button">Delete</button>
                  </div>
                </li>
              )
            }
          </ul>
        )}
      </section>
    </main>
  )
}
