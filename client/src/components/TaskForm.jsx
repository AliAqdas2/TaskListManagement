import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { createTask } from '../services/api'
import './TaskForm.css'

const TaskForm = ({ onTaskAdded, theme }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!title.trim()) return

    setIsSubmitting(true)
    try {
      await createTask({ title, description, priority })
      setTitle('')
      setDescription('')
      setPriority('medium')
      setIsExpanded(false)
      onTaskAdded()
    } catch (error) {
      console.error('Error creating task:', error)
      alert('Failed to create task. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (theme === 'minimalist') {
    return (
      <form className={`task-form task-form-minimalist`} onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="form-input-minimalist"
            required
          />
          <button 
            type="submit" 
            className="form-submit-minimalist"
            disabled={isSubmitting}
          >
            {isSubmitting ? '...' : '+'}
          </button>
        </div>
      </form>
    )
  }

  return (
    <form className={`task-form task-form-engaging`} onSubmit={handleSubmit}>
      <div 
        className="form-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h2 className="form-title">Create New Task</h2>
        <span className="form-toggle-icon">
          {isExpanded ? '▼' : '▲'}
        </span>
      </div>

      {isExpanded && (
        <div className="form-content">
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              className="form-input-engaging"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description..."
              className="form-textarea-engaging"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <div className="priority-buttons">
              {['low', 'medium', 'high'].map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`priority-btn priority-${p} ${priority === p ? 'active' : ''}`}
                  onClick={() => setPriority(p)}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            className="form-submit-engaging"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating...' : (
              <>
                <FaPlus style={{ marginRight: '0.5rem' }} />
                Create Task
              </>
            )}
          </button>
        </div>
      )}
    </form>
  )
}

export default TaskForm

