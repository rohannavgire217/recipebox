import assert from 'node:assert/strict'
import test from 'node:test'
import filterRecipes from './filterRecipes.js'
import recipes from './recipes.js'

const defaultOptions = {
  activeFilter: 'all',
  activeView: 'discover',
  category: 'all',
  favourites: [],
  maxTime: 60,
  search: '',
  showFavouritesOnly: false,
  sortOrder: 'featured',
}

test('search is case-insensitive and matches recipe names', () => {
  const results = filterRecipes(recipes, {
    ...defaultOptions,
    search: 'LEMONY',
  })

  assert.deepEqual(
    results.map((recipe) => recipe.id),
    ['lemon-pasta'],
  )
  assert.deepEqual(
    filterRecipes(recipes, { ...defaultOptions, search: 'olive oil' }),
    [],
  )
})

test('all recipes have unique ids and complete card data', () => {
  const ids = recipes.map((recipe) => recipe.id)
  const mealCategories = ['Breakfast', 'Lunch', 'Dinner', 'Dessert']

  assert.equal(new Set(ids).size, ids.length)
  assert.ok(recipes.length > 9)

  for (const recipe of recipes) {
    assert.ok(recipe.name)
    assert.ok(mealCategories.includes(recipe.mealCategory))
    assert.ok(recipe.time > 0)
    assert.ok(recipe.image)
    assert.ok(recipe.ingredients.length > 0)
    assert.equal(typeof recipe.veg, 'boolean')
  }
})

test('category and search filters apply together', () => {
  const results = filterRecipes(recipes, {
    ...defaultOptions,
    category: 'Dinner',
    search: 'chicken',
  })

  assert.deepEqual(
    results.map((recipe) => recipe.id),
    ['roast-chicken'],
  )
})

test('favourites-only combines with other filters', () => {
  const results = filterRecipes(recipes, {
    ...defaultOptions,
    category: 'Dinner',
    favourites: ['crispy-salmon', 'roast-chicken'],
    search: 'salmon',
    showFavouritesOnly: true,
  })

  assert.deepEqual(
    results.map((recipe) => recipe.id),
    ['crispy-salmon'],
  )
})

test('maximum cooking time excludes recipes that take longer', () => {
  const results = filterRecipes(recipes, {
    ...defaultOptions,
    category: 'Dinner',
    maxTime: 30,
  })

  assert.deepEqual(
    results.map((recipe) => recipe.id),
    ['lemon-pasta', 'crispy-salmon', 'veggie-tacos'],
  )
})

test('quick and vegetarian filters combine, and unmatched filters are empty', () => {
  const results = filterRecipes(recipes, {
    ...defaultOptions,
    activeFilter: 'quick',
    category: 'Breakfast',
  })

  assert.deepEqual(
    results.map((recipe) => recipe.id),
    ['berry-oats'],
  )
  assert.deepEqual(
    filterRecipes(recipes, { ...defaultOptions, search: 'not a recipe' }),
    [],
  )
})
