function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="The Cozy Table home">
        <span className="brand-mark" aria-hidden="true">
          ct
        </span>
        <span>The Cozy Table</span>
      </a>
      <p className="header-note">A home for the recipes you come back to.</p>
      <span className="header-sparkle" aria-hidden="true">
        ✳
      </span>
    </header>
  )
}

export default Header
