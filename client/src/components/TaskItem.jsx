import { useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import './TaskItem.css'

const TaskItem = ({ task, onToggleComplete, onDelete, onUpdate, theme }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [editDescription, setEditDescription] = useState(task.description)
  const [editPriority, setEditPriority] = useState(task.priority)

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription,
        priority: editPriority
      })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setEditDescription(task.description)
    setEditPriority(task.priority)
    setIsEditing(false)
  }

  if (theme === 'minimalist') {
    return (
      <div className={`task-item task-item-minimalist ${task.completed ? 'completed' : ''}`}>
        <div className="task-content-minimalist">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id, task.completed)}
            className="task-checkbox-minimalist"
          />
          <div className="task-text-minimalist">
            <div className="task-title-minimalist">{task.title}</div>
            {task.description && (
              <div className="task-description-minimalist">{task.description}</div>
            )}
          </div>
        </div>
        <button
          className="task-delete-minimalist"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          ×
        </button>
      </div>
    )
  }

  if (isEditing) {
    return (
      <div className="task-item task-item-engaging editing">
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Task title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Description (optional)"
            rows="2"
          />
          <div className="edit-priority">
            {['low', 'medium', 'high'].map(p => (
              <button
                key={p}
                type="button"
                className={`edit-priority-btn priority-${p} ${editPriority === p ? 'active' : ''}`}
                onClick={() => setEditPriority(p)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <div className="edit-actions">
            <button className="edit-save" onClick={handleSave}>
              Save
            </button>
            <button className="edit-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`task-item task-item-engaging ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
      <div className="task-checkbox-wrapper">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id, task.completed)}
          className="task-checkbox-engaging"
          id={`task-${task.id}`}
        />
        <label htmlFor={`task-${task.id}`} className="checkbox-label"></label>
      </div>

      <div className="task-content-engaging" onClick={() => setIsEditing(true)}>
        <div className="task-title-engaging">{task.title}</div>
        {task.description && (
          <div className="task-description-engaging">{task.description}</div>
        )}
        <div className="task-meta">
          <span className={`priority-badge priority-${task.priority}`}>
            {task.priority}
          </span>
          {task.completedAt && (
            <span className="completed-date">
              Completed {new Date(task.completedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          className="task-edit-btn"
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
        >
          <FaEdit />
        </button>
        <button
          className="task-delete-engaging"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default TaskItem

