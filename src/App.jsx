import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  const [tasks, setTasks] = useState([])

  const addTask = (newTask) => {
    setTasks([...tasks, newTask])
  }

  const updateTask = (index, updatedTask) => {
    const updatedTasks = [...tasks]
    updatedTasks[index] = updatedTask
    setTasks(updatedTasks)
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  return (
    <main className="min-h-dvh bg-gray-50 grid place-items-center p-6">
      <section className="w-full max-w-xl rounded-2xl border bg-white p-8 shadow">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">To-Do List</h1>
        <TaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />
      </section>
    </main>
  )
}



