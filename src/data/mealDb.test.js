import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getMealById,
  getMealIngredients,
  normalizeMeal,
  searchMeals,
} from './mealDb.js'

test('ingredient helper combines measures and skips blank ingredient slots', () => {
  const meal = {
    strIngredient1: '  Chicken  ',
    strMeasure1: '  2 cups ',
    strIngredient2: ' ',
    strMeasure2: '1 tsp',
    strIngredient3: 'Salt',
    strMeasure3: '',
    strIngredient20: 'Lime',
    strMeasure20: '1',
  }

  assert.deepEqual(getMealIngredients(meal), [
    '2 cups Chicken',
    'Salt',
    '1 Lime',
  ])
})

test('API meal normalization provides route-ready recipe data', () => {
  const recipe = normalizeMeal({
    idMeal: '52772',
    strMeal: 'Teriyaki Chicken Casserole',
    strMealThumb: 'https://example.test/meal.jpg',
    strCategory: 'Chicken',
    strArea: 'Japanese',
    strInstructions: 'Bake until done.',
    strIngredient1: 'Chicken',
    strMeasure1: '2 breasts',
  })

  assert.deepEqual(
    {
      id: recipe.id,
      name: recipe.name,
      mealCategory: recipe.mealCategory,
      area: recipe.area,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
    },
    {
      id: '52772',
      name: 'Teriyaki Chicken Casserole',
      mealCategory: 'Dinner',
      area: 'Japanese',
      ingredients: ['2 breasts Chicken'],
      instructions: 'Bake until done.',
    },
  )
})

test('empty API ingredient fields produce an empty list', () => {
  assert.deepEqual(getMealIngredients({}), [])
})

test('search treats the API null-meals response as an empty result', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({ meals: null }),
  }))

  assert.deepEqual(await searchMeals('no match'), [])
})

test('lookup returns null when the API has no recipe for an id', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => ({
    ok: true,
    json: async () => ({ meals: null }),
  }))

  assert.equal(await getMealById('123'), null)
})
