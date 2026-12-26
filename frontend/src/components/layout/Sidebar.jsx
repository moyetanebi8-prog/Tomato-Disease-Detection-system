
import {
  LayoutDashboard,
  ScanSearch,
  BookOpen,
  History,
  ChartNoAxesCombined,
  Settings,
  Leaf,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

const navigationItems = [
  {
    title: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Disease Detection',
    path: '/detection',
    icon: ScanSearch,
  },
  {
    title: 'Disease Information',
    path: '/diseases',
    icon: BookOpen,
  },
  {
    title: 'Prediction History',
    path: '/history',
    icon: History,
  },
  {
    title: 'Reports',
    path: '/reports',
    icon: ChartNoAxesCombined,
  },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Leaf size={25} />
        </div>

        <div className="brand-text">
          <h2>TomatoCare</h2>
          <span>Plant Health System</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">MAIN MENU</span>

        <nav className="sidebar-navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={20} strokeWidth={1.8} />
                <span>{item.title}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <Settings size={20} strokeWidth={1.8} />
          <span>Settings</span>
        </NavLink>

        <div className="sidebar-footer">
          <div className="footer-icon">
            <Leaf size={18} />
          </div>

          <div>
            <strong>TomatoCare</strong>
            <span>AI-powered plant health</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
