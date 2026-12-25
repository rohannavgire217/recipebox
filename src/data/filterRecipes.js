function filterRecipes(recipes, options) {
  const {
    activeFilter,
    activeView,
    category,
    favourites,
    maxTime,
    search,
    showFavouritesOnly,
    sortOrder,
  } = options
  const query = search.trim().toLowerCase()

  return recipes
    .filter((recipe) => {
      const isFavourite = favourites.includes(recipe.id)
      const matchesView =
        (activeView === 'discover' || isFavourite) &&
        (!showFavouritesOnly || isFavourite)
      const matchesCategory =
        category === 'all' || recipe.mealCategory === category
      const matchesTime = recipe.time <= maxTime
      const matchesFilter =
        activeFilter === 'all' ||
        (activeFilter === 'quick' && recipe.time <= 20) ||
        (activeFilter === 'vegetarian' && recipe.veg)

      return (
        matchesView &&
        matchesCategory &&
        matchesTime &&
        matchesFilter &&
        (!query || recipe.name.toLowerCase().includes(query))
      )
    })
    .sort((first, second) =>
      sortOrder === 'quickest' ? first.time - second.time : 0,
    )
}

export default filterRecipes
