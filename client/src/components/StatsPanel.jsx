import { useEffect, useState } from 'react'
import { FaStar, FaFire, FaChartBar, FaTrophy, FaBullseye, FaAward } from 'react-icons/fa'
import { fetchStats } from '../services/api'
import './StatsPanel.css'

const StatsPanel = ({ stats: initialStats }) => {
  const [stats, setStats] = useState(initialStats)
  const [showAchievement, setShowAchievement] = useState(null)

  useEffect(() => {
    const interval = setInterval(async () => {
      const updatedStats = await fetchStats()
      setStats(updatedStats)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (stats && stats.achievements && stats.achievements.length > 0) {
      const latestAchievement = stats.achievements[stats.achievements.length - 1]
      setShowAchievement(latestAchievement)
      setTimeout(() => setShowAchievement(null), 3000)
    }
  }, [stats?.achievements])

  if (!stats) return null

  const achievementNames = {
    first_task: { icon: <FaBullseye />, text: 'First Task' },
    ten_tasks: { icon: <FaTrophy />, text: 'Ten Tasks' },
    week_streak: { icon: <FaFire />, text: 'Week Streak' }
  }

  return (
    <div className="stats-panel">
      <div className="stats-grid">
        <div className="stat-card points-card">
          <div className="stat-icon"><FaStar /></div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalPoints || 0}</div>
            <div className="stat-label">Points</div>
          </div>
        </div>

        <div className="stat-card streak-card">
          <div className="stat-icon"><FaFire /></div>
          <div className="stat-content">
            <div className="stat-value">{stats.currentStreak || 0}</div>
            <div className="stat-label">Day Streak</div>
          </div>
        </div>

        <div className="stat-card record-card">
          <div className="stat-icon"><FaChartBar /></div>
          <div className="stat-content">
            <div className="stat-value">{stats.longestStreak || 0}</div>
            <div className="stat-label">Best Streak</div>
          </div>
        </div>
      </div>

      {stats.achievements && stats.achievements.length > 0 && (
        <div className="achievements-section">
          <h3 className="achievements-title">Achievements</h3>
          <div className="achievements-list">
            {stats.achievements.map((achievement, index) => {
              const achievementData = achievementNames[achievement]
              return (
                <div key={index} className="achievement-badge">
                  {achievementData ? (
                    <>
                      <span className="achievement-icon">{achievementData.icon}</span>
                      <span>{achievementData.text}</span>
                    </>
                  ) : (
                    achievement
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showAchievement && (
        <div className="achievement-popup">
          <div className="achievement-popup-content">
            <div className="achievement-popup-icon"><FaAward /></div>
            <div className="achievement-popup-text">
              Achievement Unlocked!
            </div>
            <div className="achievement-popup-name">
              {achievementNames[showAchievement] ? (
                <>
                  <span className="achievement-icon">{achievementNames[showAchievement].icon}</span>
                  <span>{achievementNames[showAchievement].text}</span>
                </>
              ) : (
                showAchievement
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StatsPanel

