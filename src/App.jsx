import './App.css'
import { useState } from "react"
import Header from "./Header"
import TodoList from "./TodoList"
import NewTaskDialog from "./NewTaskDialog"

function App() {
  const [tasks, setTasks] = useState([]);
  
  const taskAdd = (text) => {
    const t = text.trim();
    if (!t) return false;
    setTasks(prev => [...prev, { id:Date.now(), text:t, done:false }]);
    return true;
  } 

  const toggleDone = (id) =>
    setTasks(prev => prev.map(it => it.id == id ? { ...it, done: !it.done } : it))

  const deleteTask = (id) =>
    setTasks(prev => prev.filter(it => it.id != id))

  return (
    <div className='min-h-screen bg-[rgb(202,219,248)] flex items-center justify-center'>
      <div className='w-[60%] h-[70vh] flex flex-col rounded-xl shadow relative'>
        <Header />

        <div className='mt-6 flex-1 bg-white overflow-auto rounded-b-xl'>
          <TodoList tasks={tasks} onToggle={toggleDone} onDelete={deleteTask} />
        </div>

        {/* new task */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-6">
          <NewTaskDialog onAdd={taskAdd} />
        </div>
      </div>
    </div>
  )
}

export default App
