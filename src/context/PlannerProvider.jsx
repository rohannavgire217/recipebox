import { useEffect, useState } from 'react'
import PlannerContext from './plannerContext.js'

const STORAGE_KEY = 'recipebox-planner'
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAY_NAMES = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
}

function isPlannedRecipe(recipe) {
  return (
    recipe &&
    typeof recipe.id === 'string' &&
    typeof recipe.name === 'string' &&
    Array.isArray(recipe.ingredients) &&
    recipe.ingredients.every((ingredient) => typeof ingredient === 'string')
  )
}

function createEmptyState() {
  return {
    favourites: [],
    plan: Object.fromEntries(DAYS.map((day) => [day, []])),
  }
}

function loadPlannerState() {
  const storedState = window.localStorage.getItem(STORAGE_KEY)
  if (!storedState) {
    return createEmptyState()
  }

  let parsedState
  try {
    parsedState = JSON.parse(storedState)
  } catch {
    return createEmptyState()
  }

  if (!parsedState || typeof parsedState !== 'object') {
    return createEmptyState()
  }

  return {
    favourites: Array.isArray(parsedState.favourites)
      ? parsedState.favourites.filter((id) => typeof id === 'string')
      : [],
    plan: Object.fromEntries(
      DAYS.map((day) => [
        day,
        Array.isArray(parsedState.plan?.[day])
          ? parsedState.plan[day].filter(isPlannedRecipe)
          : [],
      ]),
    ),
  }
}

function PlannerProvider({ children }) {
  const [plannerState, setPlannerState] = useState(loadPlannerState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plannerState))
  }, [plannerState])

  function toggleFavourite(recipeId) {
    setPlannerState((currentState) => ({
      ...currentState,
      favourites: currentState.favourites.includes(recipeId)
        ? currentState.favourites.filter((id) => id !== recipeId)
        : [...currentState.favourites, recipeId],
    }))
  }

  function addRecipeToPlan(day, recipe) {
    if (!DAYS.includes(day) || !isPlannedRecipe(recipe)) {
      return
    }

    setPlannerState((currentState) => {
      if (currentState.plan[day].some((entry) => entry.id === recipe.id)) {
        return currentState
      }

      return {
        ...currentState,
        plan: {
          ...currentState.plan,
          [day]: [
            ...currentState.plan[day],
            {
              id: recipe.id,
              name: recipe.name,
              ingredients: [...recipe.ingredients],
            },
          ],
        },
      }
    })
  }

  function removeRecipeFromPlan(day, recipeId) {
    setPlannerState((currentState) => ({
      ...currentState,
      plan: {
        ...currentState.plan,
        [day]: currentState.plan[day].filter(
          (recipe) => recipe.id !== recipeId,
        ),
      },
    }))
  }

  return (
    <PlannerContext.Provider
      value={{
        addRecipeToPlan,
        dayNames: DAY_NAMES,
        days: DAYS,
        favourites: plannerState.favourites,
        plan: plannerState.plan,
        removeRecipeFromPlan,
        toggleFavourite,
      }}
    >
      {children}
    </PlannerContext.Provider>
  )
}

export default PlannerProvider
