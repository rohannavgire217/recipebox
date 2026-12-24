function Header() {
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
      <div className="profile-chip">
        <span className="profile-avatar" aria-hidden="true">
          ♡
        </span>
        <span className="profile-name">Home cook</span>
      </div>
    </header>
  )
}

export default Header
