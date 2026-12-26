import IngredientList from './IngredientList.jsx'
import { Link } from 'react-router-dom'

function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        <img
          className="recipe-image"
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
        />
        <span className="recipe-category">{recipe.category}</span>
        {recipe.veg && <span className="diet-badge">VEG</span>}
        <button
          aria-label={
            isFavorite
              ? `Remove ${recipe.name} from saved recipes`
              : `Save ${recipe.name}`
          }
          aria-pressed={isFavorite}
          className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
          onClick={onToggleFavorite}
          type="button"
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="recipe-details">
        <div className="recipe-title-row">
          <h2>{recipe.name}</h2>
          {Number.isFinite(recipe.time) ? (
            <span className="recipe-time" aria-label={`${recipe.time} minutes`}>
              <span aria-hidden="true">◷</span> {recipe.time} min
            </span>
          ) : (
            <span className="recipe-time">Time varies</span>
          )}
        </div>
        <IngredientList ingredients={recipe.ingredients} />
        <span className="card-view-label">
          Open recipe <span aria-hidden="true">↗</span>
        </span>
      </div>
      <Link
        aria-label={`View ${recipe.name} details`}
        className="recipe-card-open"
        to={`/recipe/${encodeURIComponent(recipe.id)}`}
      >
        <span className="visually-hidden">View {recipe.name} details</span>
      </Link>
    </article>
  )
}

export default RecipeCard
