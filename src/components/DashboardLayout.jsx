import { NavLink, Outlet } from 'react-router-dom'
import Header from './Header.jsx'

function DashboardLayout({ theme, onToggleTheme, favouriteCount }) {
  return (
    <div className="dashboard-shell" data-theme={theme}>
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="Saffron & Salt home">
          <span className="brand-mark" aria-hidden="true">
            SS
          </span>
          <span className="brand-name">Saffron &amp; Salt</span>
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
            <span className="nav-count">{favouriteCount}</span>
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
