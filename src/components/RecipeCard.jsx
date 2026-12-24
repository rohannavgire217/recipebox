import IngredientList from './IngredientList.jsx'

function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap">
        <img className="recipe-image" src={recipe.image} alt={recipe.name} />
        <span className="recipe-category">{recipe.category}</span>
        {recipe.veg && <span className="diet-badge">VEG</span>}
      </div>
      <div className="recipe-details">
        <div className="recipe-title-row">
          <h2>{recipe.name}</h2>
          <span className="recipe-time" aria-label={`${recipe.time} minutes`}>
            <span aria-hidden="true">◷</span> {recipe.time} min
          </span>
        </div>
        <IngredientList ingredients={recipe.ingredients} />
      </div>
    </article>
  )
}

export default RecipeCard
