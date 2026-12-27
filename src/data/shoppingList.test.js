import assert from 'node:assert/strict'
import test from 'node:test'
import getShoppingList from './shoppingList.js'

test('shopping list removes duplicate ingredient names across planned days', () => {
  const plan = {
    Mon: [{ ingredients: [' Olive oil ', 'Salt'] }],
    Tue: [{ ingredients: ['olive oil', 'Rice', 'salt'] }],
  }

  assert.deepEqual(getShoppingList(plan, ['Mon', 'Tue']), [
    'Olive oil',
    'Salt',
    'Rice',
  ])
})
