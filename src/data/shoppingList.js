function getShoppingList(plan, days) {
  const seenIngredients = new Set()
  const ingredients = []

  days.forEach((day) => {
    plan[day].forEach((recipe) => {
      recipe.ingredients.forEach((ingredient) => {
        const displayIngredient = ingredient.trim()
        const normalizedIngredient = displayIngredient.toLowerCase()
        if (normalizedIngredient && !seenIngredients.has(normalizedIngredient)) {
          seenIngredients.add(normalizedIngredient)
          ingredients.push(displayIngredient)
        }
      })
    })
  })

  return ingredients
}

export default getShoppingList
