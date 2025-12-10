import { useState, useEffect } from 'react'
import './App.css'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import ThemeToggle from './components/ThemeToggle'
import StatsPanel from './components/StatsPanel'
import { fetchTasks, fetchStats } from './services/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState(null)
  const [theme, setTheme] = useState('minimalist') // 'minimalist' or 'engaging'
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [tasksData, statsData] = await Promise.all([
        fetchTasks(),
        fetchStats()
      ])
      setTasks(tasksData)
      setStats(statsData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTaskUpdate = () => {
    loadData()
  }

  if (loading) {
    return (
      <div className={`app-loading app-${theme}`}>
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className={`app app-${theme}`}>
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </header>

        <main className="app-main">
          {theme === 'engaging' && <StatsPanel stats={stats} />}
          
          <div className="content-wrapper">
            <TaskForm 
              onTaskAdded={handleTaskUpdate} 
              theme={theme}
            />
            <TaskList 
              tasks={tasks} 
              onTaskUpdate={handleTaskUpdate}
              theme={theme}
            />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App

