import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard.jsx'
import filterRecipes from '../data/filterRecipes.js'
import { getMealAreas, getMealsByArea, searchMeals } from '../data/mealDb.js'
import recipes from '../data/recipes.js'
import usePlanner from '../context/usePlanner.js'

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

function HomePage() {
  const { favourites, toggleFavourite } = usePlanner()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeView = searchParams.get('view') === 'saved' ? 'saved' : 'discover'
  const [category, setCategory] = useState('all')
  const [activeFilter, setActiveFilter] = useState('all')
  const [maxTime, setMaxTime] = useState(60)
  const [apiSearch, setApiSearch] = useState('paneer')
  const [submittedSearch, setSubmittedSearch] = useState('paneer')
  const [selectedArea, setSelectedArea] = useState('')
  const [apiRecipes, setApiRecipes] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [areas, setAreas] = useState([])
  const [areasLoading, setAreasLoading] = useState(true)
  const [areasError, setAreasError] = useState('')
  const [reloadSearch, setReloadSearch] = useState(0)
  const [reloadAreas, setReloadAreas] = useState(0)
  const searchController = useRef(null)
  const areasController = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    searchController.current = controller

    const request = selectedArea
      ? getMealsByArea(selectedArea, controller.signal)
      : submittedSearch.trim()
        ? searchMeals(submittedSearch, controller.signal)
        : Promise.resolve([])

    request
      .then((meals) => {
        if (searchController.current === controller) {
          setApiRecipes(meals)
          setError('')
        }
      })
      .catch((requestError) => {
        if (
          requestError.name !== 'AbortError' &&
          searchController.current === controller
        ) {
          setError('We couldn’t reach TheMealDB. Check your connection and try again.')
        }
      })
      .finally(() => {
        if (searchController.current === controller) {
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
      if (searchController.current === controller) {
        searchController.current = null
      }
    }
  }, [reloadSearch, selectedArea, submittedSearch])

  useEffect(() => {
    const controller = new AbortController()
    areasController.current = controller

    getMealAreas(controller.signal)
      .then((availableAreas) => {
        if (areasController.current === controller) {
          setAreas(availableAreas)
        }
      })
      .catch((requestError) => {
        if (
          requestError.name !== 'AbortError' &&
          areasController.current === controller
        ) {
          setAreasError('We couldn’t load the cuisine list. Please try again.')
        }
      })
      .finally(() => {
        if (areasController.current === controller) {
          setAreasLoading(false)
        }
      })

    return () => {
      controller.abort()
      if (areasController.current === controller) {
        areasController.current = null
      }
    }
  }, [reloadAreas])

  const localRecipes = useMemo(
    () =>
      filterRecipes(recipes, {
        activeFilter,
        activeView,
        category,
        favourites,
        maxTime,
        search: '',
        showFavouritesOnly: false,
        sortOrder: 'featured',
      }),
    [activeFilter, activeView, category, favourites, maxTime],
  )

  const visibleApiRecipes = useMemo(
    () =>
      (apiRecipes || []).filter((recipe) => {
        const isFavourite = favourites.includes(recipe.id)
        return (
          (category === 'all' || recipe.mealCategory === category) &&
          (activeView !== 'saved' || isFavourite)
        )
      }),
    [activeView, apiRecipes, category, favourites],
  )

  const vegetarianCount = recipes.filter((recipe) => recipe.veg).length
  const averageTime = Math.round(
    recipes.reduce((total, recipe) => total + recipe.time, 0) / recipes.length,
  )
  const pageTitle =
    activeView === 'saved' ? 'Your saved recipes' : 'Find your next favorite.'

  function handleApiSearch(event) {
    event.preventDefault()
    setSelectedArea('')
    setSubmittedSearch(apiSearch.trim())
    setLoading(true)
    setError('')
    setReloadSearch((current) => current + 1)
  }

  function retryApiSearch() {
    setLoading(true)
    setError('')
    setReloadSearch((current) => current + 1)
  }

  function retryAreaList() {
    setAreasLoading(true)
    setAreasError('')
    setReloadAreas((current) => current + 1)
  }

  function resetFilters() {
    setSearchParams({})
    setCategory('all')
    setActiveFilter('all')
    setMaxTime(60)
  }

  return (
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

      <section className="api-section" aria-labelledby="api-heading">
        <div className="api-section-heading">
          <div>
            <p className="eyebrow">A WORLD OF DISHES</p>
            <h2 id="api-heading">Explore real recipes</h2>
          </div>
          <span className="api-source">Powered by TheMealDB</span>
        </div>
        <form className="api-search-form" onSubmit={handleApiSearch}>
          <label className="api-search-box">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>
            <span className="visually-hidden">Search TheMealDB recipes</span>
            <input
              onChange={(event) => setApiSearch(event.target.value)}
              placeholder="Search thousands of dishes..."
              type="search"
              value={apiSearch}
            />
          </label>
          <button className="api-search-button" disabled={loading} type="submit">
            {loading ? 'Searching…' : 'Search recipes'}
          </button>
        </form>

        <div className="api-cuisine-filter">
          <label htmlFor="cuisine-area">Browse recipes by cuisine</label>
          <select
            disabled={areasLoading || areas.length === 0}
            id="cuisine-area"
            onChange={(event) => {
              setSelectedArea(event.target.value)
              setLoading(true)
              setError('')
            }}
            value={selectedArea}
          >
            <option value="">All cuisines · search results</option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        {areasError && (
          <div className="api-error" role="alert">
            <p>{areasError}</p>
            <button
              className="text-button"
              onClick={retryAreaList}
              type="button"
            >
              Try again
            </button>
          </div>
        )}

        {error && (
          <div className="api-error" role="alert">
            <p>{error}</p>
            <button
              className="text-button"
              disabled={loading}
              onClick={retryApiSearch}
              type="button"
            >
              Try again
            </button>
          </div>
        )}

        {loading && (
          <p className="api-status" role="status">
            {selectedArea
              ? `Finding ${selectedArea} recipes…`
              : 'Finding something delicious…'}
          </p>
        )}

        {!loading && !error && visibleApiRecipes.length === 0 && (
          <div className="api-empty-state">
            <h3>No recipes found</h3>
            <p>Try another search, or choose a different category.</p>
          </div>
        )}

        {visibleApiRecipes.length > 0 && (
          <div className="api-recipe-grid">
            {visibleApiRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavorite={favourites.includes(recipe.id)}
                onToggleFavorite={() => toggleFavourite(recipe.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="collection-section" aria-labelledby="collection-title">
        <div className="collection-heading">
          <div>
            <p className="eyebrow">
              {activeView === 'saved' ? 'KEEPERS & FAVOURITES' : 'MADE WITH LOVE'}
            </p>
            <h2 id="collection-title">{pageTitle}</h2>
          </div>
          {activeView === 'saved' && (
            <Link className="text-button" to="/">
              Discover all recipes <span aria-hidden="true">→</span>
            </Link>
          )}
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
              checked={activeView === 'saved'}
              onChange={(event) =>
                setSearchParams(event.target.checked ? { view: 'saved' } : {})
              }
              type="checkbox"
            />
            <span className="favourites-toggle-track" aria-hidden="true">
              <span />
            </span>
            <span>Show favourites only</span>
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

        {localRecipes.length > 0 ? (
          <>
            <div className="results-caption" aria-live="polite">
              <span>{localRecipes.length} recipes</span>
              <span>·</span>
              <span>from your recipe box</span>
            </div>
            <div className="recipe-grid">
              {localRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favourites.includes(recipe.id)}
                  onToggleFavorite={() => toggleFavourite(recipe.id)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
              ♡
            </span>
            <h3>No recipes found</h3>
            <p>Try another search or adjust your recipe box filters.</p>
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
  )
}

export default HomePage
