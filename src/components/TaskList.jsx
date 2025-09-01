import TaskItem from './TaskItem'

export default function TaskList({ tasks, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return <p className="mt-6 text-gray-400 italic">No hay tareas aún.</p>
  }

  return (
    <ul className="mt-6 space-y-3">
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          index={index}
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
