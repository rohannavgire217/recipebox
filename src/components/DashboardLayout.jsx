import { NavLink, Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import usePlanner from '../context/usePlanner.js'

function DashboardLayout({ theme, onToggleTheme }) {
  const { favourites } = usePlanner()

  return (
    <div className="dashboard-shell" data-theme={theme}>
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="Sunlit Pantry home">
          <img
            alt=""
            aria-hidden="true"
            className="brand-logo"
            src="/sunlit-pantry-logo.png"
          />
          <span className="brand-name">Sunlit Pantry</span>
        </NavLink>

        <p className="sidebar-label">YOUR KITCHEN</p>
        <nav className="sidebar-nav" aria-label="Recipe navigation">
          <NavLink
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            end
            to="/"
          >
            <span className="nav-icon" aria-hidden="true">
              ◫
            </span>
            Discover
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            to="/?view=saved"
          >
            <span className="nav-icon heart-icon" aria-hidden="true">
              ♡
            </span>
            Saved recipes
            <span className="nav-count">{favourites.length}</span>
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            to="/planner"
          >
            <span className="nav-icon" aria-hidden="true">
              ▦
            </span>
            Meal planner
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <span className="online-dot" />
          Your kitchen, your rules
        </div>
      </aside>

      <main className="dashboard-main" id="home">
        <Header theme={theme} onToggleTheme={onToggleTheme} />
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
