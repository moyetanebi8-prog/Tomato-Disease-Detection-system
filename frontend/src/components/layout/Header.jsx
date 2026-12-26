
import { Search, Bell, ChevronDown, Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const pageInformation = {
  '/': {
    title: 'Dashboard',
    subtitle: 'Monitor your tomato plant health and disease detection activity.',
  },
  '/detection': {
    title: 'Disease Detection',
    subtitle: 'Upload or capture a tomato leaf image to identify its disease.',
  },
  '/diseases': {
    title: 'Disease Information',
    subtitle: 'Explore tomato diseases, symptoms, and useful information.',
  },
  '/history': {
    title: 'Prediction History',
    subtitle: 'Review your previous tomato disease predictions.',
  },
  '/reports': {
    title: 'Reports & Analytics',
    subtitle: 'Analyze disease detection results and system performance.',
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Manage your application preferences.',
  },
}

function Header({ onMenuClick, displayName = 'Administrator' }) {
  const location = useLocation()

  const currentPage = pageInformation[location.pathname] || {
    title: 'TomatoCare',
    subtitle: 'Tomato Plant Disease Detection System.',
  }

  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'A'

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <div className="page-heading">
          <h1>{currentPage.title}</h1>
          <p>{currentPage.subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
          />
          <kbd>Ctrl K</kbd>
        </div>

        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <button
          type="button"
          className="profile-button"
          aria-label="User profile"
        >
          <div className="profile-avatar">{initials}</div>

          <div className="profile-details">
            <strong>{displayName}</strong>
            <span>System Manager</span>
          </div>

          <ChevronDown size={17} />
        </button>
      </div>
    </header>
  )
}

export default Header
