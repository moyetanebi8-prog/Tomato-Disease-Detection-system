
import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'

import {
  getSettings,
  saveSettings,
} from '../services/settingsService'

function MainLayout() {
  const location = useLocation()

  const [settings, setSettings] = useState(() => getSettings())

  const [sidebarState, setSidebarState] = useState({
    open: false,
    path: '',
  })

  // Save application preferences whenever they change.
  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  // Update selected settings without removing other preferences.
  const updateSettings = (updates) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      ...updates,
    }))
  }

  const isSidebarOpen =
    sidebarState.open &&
    sidebarState.path === location.pathname

  const toggleSidebar = () => {
    setSidebarState({
      open: !isSidebarOpen,
      path: location.pathname,
    })
  }

  const closeSidebar = () => {
    setSidebarState({
      open: false,
      path: location.pathname,
    })
  }

  return (
    <div
      className={`app-shell ${
        settings.theme === 'dark' ? 'theme-dark' : ''
      }`}
    >
      <div
        className={`sidebar-container ${
          isSidebarOpen ? 'sidebar-open' : ''
        }`}
      >
        <Sidebar />
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close navigation menu"
        />
      )}

      <div className="main-area">
        <Header
          onMenuClick={toggleSidebar}
          displayName={settings.displayName}
        />

        <main className="page-content">
          <Outlet
            context={{
              settings,
              updateSettings,
            }}
          />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
