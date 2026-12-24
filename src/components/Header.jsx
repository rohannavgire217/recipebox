function Header({ theme, onToggleTheme }) {
  const today = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date())

  return (
    <header className="topbar">
      <div>
        <p className="topbar-kicker">YOUR LITTLE CORNER OF THE INTERNET</p>
        <p className="topbar-date">{today}</p>
      </div>
      <div className="topbar-actions">
        <button
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-pressed={theme === 'dark'}
          className="theme-toggle"
          onClick={onToggleTheme}
          type="button"
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {theme === 'light' ? '☾' : '☀'}
          </span>
          <span className="theme-toggle-label">
            {theme === 'light' ? 'Dark' : 'Light'}
          </span>
        </button>
        <div className="profile-chip">
          <span className="profile-avatar" aria-hidden="true">
            ♡
          </span>
          <span className="profile-name">Home cook</span>
        </div>
      </div>
    </header>
  )
}

export default Header
