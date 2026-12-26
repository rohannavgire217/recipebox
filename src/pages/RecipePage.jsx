import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMealById } from '../data/mealDb.js'

function RecipePage({ localRecipes, favourites, onToggleFavourite }) {
  const { id } = useParams()
  const localRecipe = localRecipes.find((recipe) => recipe.id === id)
  const [remoteState, setRemoteState] = useState({
    id: null,
    recipe: null,
    error: '',
  })
  const recipe =
    localRecipe || (remoteState.id === id ? remoteState.recipe : null)
  const error = remoteState.id === id ? remoteState.error : ''
  const loading = !localRecipe && remoteState.id !== id

  useEffect(() => {
    if (localRecipe) {
      return undefined
    }

    const controller = new AbortController()
    getMealById(id, controller.signal)
      .then((meal) => setRemoteState({ id, recipe: meal, error: '' }))
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setRemoteState({
            id,
            recipe: null,
            error:
              'We couldn’t load this recipe. Check your connection and try again.',
          })
        }
      })

    return () => controller.abort()
  }, [id, localRecipe])

  if (loading) {
    return (
      <main className="dashboard-content recipe-page">
        <p className="api-status" role="status">
          Loading recipe…
        </p>
      </main>
    )
  }

  if (error || !recipe) {
    return (
      <main className="dashboard-content recipe-page">
        <div className="empty-state">
          <h1>{error ? 'Recipe unavailable' : 'Recipe not found'}</h1>
          <p>{error || 'This recipe may no longer be available.'}</p>
          <Link className="text-button" to="/">
            Back to recipes <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
    )
  }

  const isFavourite = favourites.includes(recipe.id)

  return (
    <main className="dashboard-content recipe-page">
      <Link className="back-link" to="/">
        <span aria-hidden="true">←</span> Back to recipes
      </Link>
      <article className="recipe-detail-card">
        <img className="recipe-detail-image" src={recipe.image} alt={recipe.name} />
        <div className="recipe-detail-content">
          <div className="recipe-detail-heading">
            <div>
              <p className="eyebrow">{recipe.category}</p>
              <h1>{recipe.name}</h1>
              <div className="dialog-meta">
                {recipe.area && <span>{recipe.area} cuisine</span>}
                {Number.isFinite(recipe.time) && (
                  <span>◷ &nbsp;{recipe.time} minutes</span>
                )}
                {recipe.veg && <span>♧ &nbsp;Vegetarian</span>}
              </div>
            </div>
            <button
              aria-label={
                isFavourite
                  ? 'Remove from saved recipes'
                  : 'Save recipe'
              }
              aria-pressed={isFavourite}
              className={`dialog-favorite ${isFavourite ? 'is-favorite' : ''}`}
              onClick={() => onToggleFavourite(recipe.id)}
              type="button"
            >
              {isFavourite ? '♥' : '♡'}
            </button>
          </div>

          <section className="detail-ingredients">
            <h2>Ingredients</h2>
            {recipe.ingredients.length > 0 ? (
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
            ) : (
              <p>Ingredient details are not available for this recipe.</p>
            )}
          </section>

          {recipe.instructions && (
            <section className="detail-instructions">
              <h2>How to make it</h2>
              <p>{recipe.instructions}</p>
            </section>
          )}

          {recipe.sourceUrl && (
            <a
              className="source-link"
              href={recipe.sourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              View original recipe <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </article>
    </main>
  )
}

export default RecipePage
