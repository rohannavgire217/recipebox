const VISIBLE_INGREDIENTS = 4

function IngredientList({ ingredients }) {
  const visibleIngredients = ingredients.slice(0, VISIBLE_INGREDIENTS)
  const remainingCount = ingredients.length - visibleIngredients.length

  return (
    <div className="ingredients">
      <p className="ingredients-label">YOU&apos;LL NEED</p>
      <ul>
        {visibleIngredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      {remainingCount > 0 && (
        <p className="ingredients-more">+ {remainingCount} more</p>
      )}
    </div>
  )
}

export default IngredientList
