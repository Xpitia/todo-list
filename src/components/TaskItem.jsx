import { useState } from 'react'

export default function TaskItem({ task, index, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [newText, setNewText] = useState(task.text)

  const handleCheckbox = () => {
    onUpdate(index, { ...task, completed: !task.completed })
  }

  const handleEdit = () => {
    setEditing(true)
  }

  const handleSave = () => {
    if (!newText.trim()) return
    onUpdate(index, { ...task, text: newText })
    setEditing(false)
  }

  return (
    <li className="flex items-center justify-between rounded-xl border px-4 py-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleCheckbox}
          className="w-5 h-5 text-indigo-600"
        />
        {editing ? (
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        ) : (
          <span className={task.completed ? 'line-through text-gray-500' : ''}>
            {task.text}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {editing ? (
          <button onClick={handleSave} className="text-green-600 hover:underline text-sm">
            Guardar
          </button>
        ) : (
          <button onClick={handleEdit} className="text-blue-600 hover:underline text-sm">
            Editar
          </button>
        )}
        <button
          onClick={() => onDelete(index)}
          className="text-sm text-red-500 hover:underline"
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}
