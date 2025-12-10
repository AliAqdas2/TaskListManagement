import { FaMoon, FaSun } from 'react-icons/fa'
import './ThemeToggle.css'

const ThemeToggle = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(theme === 'minimalist' ? 'engaging' : 'minimalist')
  }

  return (
    <button 
      className={`theme-toggle theme-toggle-${theme}`}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <span className="toggle-icon">
        {theme === 'minimalist' ? <FaMoon /> : <FaSun />}
      </span>
      <span className="toggle-label">
        {theme === 'minimalist' ? 'Engaging Mode' : 'Minimalist Mode'}
      </span>
    </button>
  )
}

export default ThemeToggle

