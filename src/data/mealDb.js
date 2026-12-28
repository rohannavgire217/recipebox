const API_ROOT = 'https://www.themealdb.com/api/json/v1/1'

export function getMealIngredients(meal) {
  const ingredients = []

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim()
    if (!ingredient) {
      continue
    }

    const measure = meal[`strMeasure${index}`]?.trim()
    ingredients.push(measure ? `${measure} ${ingredient}` : ingredient)
  }

  return ingredients
}

export function normalizeMeal(meal) {
  const sourceCategory = meal.strCategory?.trim() || 'Recipe'
  const normalizedCategory = sourceCategory.toLowerCase()
  let mealCategory = 'Dinner'

  if (normalizedCategory.includes('breakfast')) {
    mealCategory = 'Breakfast'
  } else if (
    normalizedCategory.includes('dessert') ||
    normalizedCategory.includes('sweet')
  ) {
    mealCategory = 'Dessert'
  } else if (
    ['seafood', 'vegetarian', 'vegan', 'side', 'starter'].some((category) =>
      normalizedCategory.includes(category),
    )
  ) {
    mealCategory = 'Lunch'
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal?.trim() || 'Untitled recipe',
    category: sourceCategory.toUpperCase(),
    mealCategory,
    time: null,
    image: meal.strMealThumb || '',
    ingredients: getMealIngredients(meal),
    veg: ['vegetarian', 'vegan'].some((category) =>
      normalizedCategory.includes(category),
    ),
    area: meal.strArea?.trim() || '',
    instructions: meal.strInstructions?.trim() || '',
    sourceUrl: meal.strSource || '',
    youtubeUrl: meal.strYoutube || '',
  }
}

async function fetchMeals(endpoint, signal) {
  const response = await fetch(`${API_ROOT}/${endpoint}`, { signal })
  if (!response.ok) {
    throw new Error(`The recipe service responded with ${response.status}.`)
  }

  const data = await response.json()
  return data.meals
}

export async function searchMeals(query, signal) {
  const meals = await fetchMeals(
    `search.php?s=${encodeURIComponent(query.trim())}`,
    signal,
  )

  return Array.isArray(meals) ? meals.map(normalizeMeal) : []
}

export async function getMealAreas(signal) {
  const areas = await fetchMeals('list.php?a=list', signal)
  return Array.isArray(areas)
    ? areas.map((area) => area.strArea?.trim()).filter(Boolean)
    : []
}

export async function getMealsByArea(area, signal) {
  const meals = await fetchMeals(
    `filter.php?a=${encodeURIComponent(area.trim())}`,
    signal,
  )

  return Array.isArray(meals)
    ? meals.map((meal) => normalizeMeal({ ...meal, strArea: area.trim() }))
    : []
}

export async function getMealById(id, signal) {
  const meals = await fetchMeals(`lookup.php?i=${encodeURIComponent(id)}`, signal)
  return Array.isArray(meals) && meals.length > 0
    ? normalizeMeal(meals[0])
    : null
}
