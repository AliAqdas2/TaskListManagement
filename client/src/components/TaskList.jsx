import { useState } from 'react'
import { FaClipboardList, FaHandSparkles } from 'react-icons/fa'
import { updateTask, deleteTask } from '../services/api'
import TaskItem from './TaskItem'
import './TaskList.css'

const TaskList = ({ tasks, onTaskUpdate, theme }) => {
  const [filter, setFilter] = useState('all') // 'all', 'active', 'completed'

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const handleToggleComplete = async (id, completed) => {
    try {
      await updateTask(id, { completed: !completed })
      onTaskUpdate()
    } catch (error) {
      console.error('Error updating task:', error)
      alert('Failed to update task. Please try again.')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id)
        onTaskUpdate()
      } catch (error) {
        console.error('Error deleting task:', error)
        alert('Failed to delete task. Please try again.')
      }
    }
  }

  const handleUpdate = async (id, updates) => {
    try {
      await updateTask(id, updates)
      onTaskUpdate()
    } catch (error) {
      console.error('Error updating task:', error)
      alert('Failed to update task. Please try again.')
    }
  }

  if (theme === 'minimalist') {
    return (
      <div className="task-list task-list-minimalist">
        {tasks.length === 0 ? (
          <div className="empty-state-minimalist">
            <p>No tasks yet. Add one above to get started.</p>
          </div>
        ) : (
          <>
            {filteredTasks.length === 0 ? (
              <div className="empty-state-minimalist">
                <p>No {filter} tasks.</p>
              </div>
            ) : (
              <div className="tasks-container-minimalist">
                {filteredTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDelete}
                    onUpdate={handleUpdate}
                    theme={theme}
                  />
                ))}
              </div>
            )}
            {tasks.length > 0 && (
              <div className="filter-buttons-minimalist">
                <button
                  className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                  onClick={() => setFilter('all')}
                >
                  All ({tasks.length})
                </button>
                <button
                  className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                  onClick={() => setFilter('active')}
                >
                  Active ({tasks.filter(t => !t.completed).length})
                </button>
                <button
                  className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed ({tasks.filter(t => t.completed).length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    )
  }

  return (
    <div className="task-list task-list-engaging">
      <div className="list-header">
        <h2 className="list-title">Your Tasks</h2>
        {tasks.length > 0 && (
          <div className="task-count-badge">
            {tasks.filter(t => !t.completed).length} Active
          </div>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state-engaging">
          <div className="empty-icon"><FaClipboardList /></div>
          <p className="empty-text">No tasks yet!</p>
          <p className="empty-subtext">Create your first task to get started</p>
        </div>
      ) : (
        <>
          <div className="filter-tabs">
            {[
              { key: 'all', label: 'All', count: tasks.length },
              { key: 'active', label: 'Active', count: tasks.filter(t => !t.completed).length },
              { key: 'completed', label: 'Done', count: tasks.filter(t => t.completed).length }
            ].map(tab => (
              <button
                key={tab.key}
                className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
                <span className="tab-count">{tab.count}</span>
              </button>
            ))}
          </div>

          {filteredTasks.length === 0 ? (
            <div className="empty-state-engaging">
              <div className="empty-icon"><FaSparkles /></div>
              <p className="empty-text">No {filter} tasks!</p>
            </div>
          ) : (
            <div className="tasks-container-engaging">
              {filteredTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                  theme={theme}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default TaskList

