import { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import RecipeCard from './components/RecipeCard.jsx'
import filterRecipes from './data/filterRecipes.js'
import recipes from './data/recipes.js'
import './App.css'

const categories = [
  { id: 'all', label: 'All' },
  { id: 'Breakfast', label: 'Breakfast' },
  { id: 'Lunch', label: 'Lunch' },
  { id: 'Dinner', label: 'Dinner' },
  { id: 'Dessert', label: 'Dessert' },
]

const filters = [
  { id: 'quick', label: 'Under 20 min' },
  { id: 'vegetarian', label: 'Vegetarian' },
]

function RecipeDetailsDialog({ recipe, isFavorite, onClose, onToggleFavorite }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [recipe])

  return (
    <dialog
      aria-labelledby="dialog-recipe-name"
      className="recipe-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close()
        }
      }}
      onClose={onClose}
      ref={dialogRef}
    >
      <button
        aria-label="Close recipe details"
        className="dialog-close"
        onClick={() => dialogRef.current?.close()}
        type="button"
      >
        ×
      </button>
      <div className="dialog-image-wrap">
        <img className="dialog-image" src={recipe.image} alt={recipe.name} />
        <span className="dialog-category">{recipe.category}</span>
      </div>
      <div className="dialog-content">
        <div className="dialog-title-row">
          <div>
            <p className="eyebrow">A RECIPE TO COME BACK TO</p>
            <h2 id="dialog-recipe-name">{recipe.name}</h2>
          </div>
          <button
            aria-label={isFavorite ? 'Remove from saved recipes' : 'Save recipe'}
            aria-pressed={isFavorite}
            className={`dialog-favorite ${isFavorite ? 'is-favorite' : ''}`}
            onClick={onToggleFavorite}
            type="button"
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>
        <div className="dialog-meta">
          <span>◷ &nbsp;{recipe.time} minutes</span>
          {recipe.veg && <span>♧ &nbsp;Vegetarian</span>}
        </div>
        <div className="dialog-ingredients">
          <h3>Gather these ingredients</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>
                <span className="ingredient-check" aria-hidden="true">
                  ✓
                </span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>
        <p className="dialog-note">
          Put on a little music, take your time, and make it your own.
        </p>
      </div>
    </dialog>
  )
}

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('recipebox-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })
  const [activeView, setActiveView] = useState('discover')
  const [category, setCategory] = useState('all')
  const [activeFilter, setActiveFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')
  const [favourites, setFavourites] = useState([])
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false)
  const [maxTime, setMaxTime] = useState(60)
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  const filteredRecipes = useMemo(
    () =>
      filterRecipes(recipes, {
        activeFilter,
        activeView,
        category,
        favourites,
        maxTime,
        search,
        showFavouritesOnly,
        sortOrder,
      }),
    [
      activeFilter,
      activeView,
      category,
      favourites,
      maxTime,
      search,
      showFavouritesOnly,
      sortOrder,
    ],
  )

  const vegetarianCount = recipes.filter((recipe) => recipe.veg).length
  const averageTime = Math.round(
    recipes.reduce((total, recipe) => total + recipe.time, 0) / recipes.length,
  )
  const pageTitle =
    activeView === 'saved' ? 'Your saved recipes' : 'Find your next favorite.'

  useEffect(() => {
    window.localStorage.setItem('recipebox-theme', theme)
  }, [theme])

  function toggleFavorite(recipeId) {
    setFavourites((currentFavourites) =>
      currentFavourites.includes(recipeId)
        ? currentFavourites.filter((id) => id !== recipeId)
        : [...currentFavourites, recipeId],
    )
  }

  function selectView(view) {
    setActiveView(view)
    setCategory('all')
    setActiveFilter('all')
    setSearch('')
  }

  function resetFilters() {
    setActiveView('discover')
    setCategory('all')
    setActiveFilter('all')
    setSearch('')
    setShowFavouritesOnly(false)
    setMaxTime(60)
  }

  return (
    <div className="dashboard-shell" data-theme={theme}>
      <aside className="sidebar">
        <a
          className="brand"
          href="#home"
          onClick={() => selectView('discover')}
          aria-label="The Cozy Table home"
        >
          <span className="brand-mark" aria-hidden="true">
            SS
          </span>
          <span className="brand-name">Saffron &amp; Salt</span>
        </a>

        <p className="sidebar-label">YOUR KITCHEN</p>
        <nav className="sidebar-nav" aria-label="Recipe navigation">
          <button
            className={`nav-link ${activeView === 'discover' ? 'active' : ''}`}
            onClick={() => selectView('discover')}
            type="button"
          >
            <span className="nav-icon" aria-hidden="true">
              ◫
            </span>
            Discover
          </button>
          <button
            className={`nav-link ${activeView === 'saved' ? 'active' : ''}`}
            onClick={() => selectView('saved')}
            type="button"
          >
            <span className="nav-icon heart-icon" aria-hidden="true">
              ♡
            </span>
            Saved recipes
            <span className="nav-count">{favourites.length}</span>
          </button>
        </nav>
        <div className="sidebar-bottom">
          <span className="online-dot" />
          Your kitchen, your rules
        </div>
      </aside>

      <main className="dashboard-main" id="home">
        <Header
          theme={theme}
          onToggleTheme={() =>
            setTheme((currentTheme) =>
              currentTheme === 'light' ? 'dark' : 'light',
            )
          }
        />

        <div className="dashboard-content">
          <section className="overview-bento" aria-label="Kitchen overview">
            <section className="welcome-row">
              <div>
                <p className="eyebrow">A FRESH PAGE IN YOUR COOKBOOK</p>
                <h1>What sounds good today?</h1>
                <p className="welcome-subtitle">
                  Little joys, lovely ingredients, and something delicious.
                </p>
              </div>
              <div className="welcome-art" aria-hidden="true">
                <span className="art-sun" />
                <span className="art-leaf art-leaf-one" />
                <span className="art-leaf art-leaf-two" />
                <span className="art-stem" />
              </div>
            </section>

            <section className="stats-row" aria-label="Recipe collection summary">
              <div className="stat-card">
                <span className="stat-icon stat-icon-green" aria-hidden="true">
                  ✳
                </span>
                <div>
                  <span className="stat-number">{recipes.length}</span>
                  <span className="stat-label">lovely recipes</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon stat-icon-peach" aria-hidden="true">
                  ♧
                </span>
                <div>
                  <span className="stat-number">{vegetarianCount}</span>
                  <span className="stat-label">plant-forward</span>
                </div>
              </div>
              <div className="stat-card">
                <span className="stat-icon stat-icon-yellow" aria-hidden="true">
                  ◷
                </span>
                <div>
                  <span className="stat-number">{averageTime} min</span>
                  <span className="stat-label">average cook time</span>
                </div>
              </div>
            </section>
          </section>

          <section className="collection-section" aria-labelledby="collection-title">
            <div className="collection-heading">
              <div>
                <p className="eyebrow">
                {activeView === 'saved' || showFavouritesOnly
                  ? 'KEEPERS & FAVOURITES'
                  : 'MADE WITH LOVE'}
                </p>
                <h2 id="collection-title">{pageTitle}</h2>
              </div>
              <label className="sort-control">
                <span>Sort by</span>
                <select
                  aria-label="Sort recipes"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="quickest">Quickest first</option>
                </select>
              </label>
            </div>

            <div className="collection-toolbar">
              <div className="filter-list" aria-label="Filter by cook time or diet">
                {filters.map((filter) => (
                  <button
                    className={`filter-chip ${activeFilter === filter.id ? 'selected' : ''}`}
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    type="button"
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
              <label className="favourites-toggle">
                <input
                  checked={showFavouritesOnly}
                  onChange={(event) =>
                    setShowFavouritesOnly(event.target.checked)
                  }
                  type="checkbox"
                />
                <span className="favourites-toggle-track" aria-hidden="true">
                  <span />
                </span>
                <span>Show favourites only</span>
              </label>
              <label className="search-box">
                <span className="search-icon" aria-hidden="true">
                  ⌕
                </span>
                <span className="visually-hidden">Search recipes</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Find a recipe or ingredient..."
                />
                <kbd>/</kbd>
              </label>
            </div>

            <div className="category-toolbar">
              <span className="category-label">COOK SOMETHING FOR</span>
              <div className="category-list" aria-label="Filter by category">
                {categories.map((item) => (
                  <button
                    aria-pressed={category === item.id}
                    className={`category-chip ${category === item.id ? 'selected' : ''}`}
                    key={item.id}
                    onClick={() => setCategory(item.id)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <label className="time-filter">
                <span>
                  Max time: <strong>{maxTime} min</strong>
                </span>
                <input
                  aria-label="Maximum cooking time"
                  max="60"
                  min="10"
                  onChange={(event) => setMaxTime(Number(event.target.value))}
                  step="5"
                  type="range"
                  value={maxTime}
                />
              </label>
            </div>

            {filteredRecipes.length > 0 ? (
              <>
                <div className="results-caption" aria-live="polite">
                  <span>{filteredRecipes.length} recipes</span>
                  <span>·</span>
                  <span>picked just for you</span>
                </div>
                <div className="recipe-grid">
                  {filteredRecipes.map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      isFavorite={favourites.includes(recipe.id)}
                      onToggleFavorite={() => toggleFavorite(recipe.id)}
                      onSelect={() => setSelectedRecipe(recipe)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                  ♡
                </span>
                <h3>
                  No recipes found
                </h3>
                <p>
                  {activeView === 'saved' || showFavouritesOnly
                    ? 'Tap a heart to save a recipe, or adjust your filters.'
                    : 'Try another search or choose a different category.'}
                </p>
                <button
                  className="text-button"
                  onClick={resetFilters}
                  type="button"
                >
                  Reset filters <span aria-hidden="true">↺</span>
                </button>
              </div>
            )}
          </section>

          <footer className="dashboard-footer">
            <span>Made for the everyday table.</span>
            <span>Good things take a little olive oil.</span>
          </footer>
        </div>
      </main>

      {selectedRecipe && (
        <RecipeDetailsDialog
          recipe={selectedRecipe}
          isFavorite={favourites.includes(selectedRecipe.id)}
          onClose={() => setSelectedRecipe(null)}
          onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
        />
      )}
    </div>
  )
}

export default App
