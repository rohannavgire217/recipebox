import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import usePlanner from '../context/usePlanner.js'
import getShoppingList from '../data/shoppingList.js'

function PlannerPage() {
  const { dayNames, days, plan, removeRecipeFromPlan } = usePlanner()
  const shoppingList = useMemo(() => getShoppingList(plan, days), [days, plan])

  return (
    <main className="dashboard-content planner-page">
      <section className="planner-heading">
        <div>
          <p className="eyebrow">A LITTLE LESS WHAT’S FOR DINNER?</p>
          <h1>Your weekly meal plan</h1>
          <p>Plan a few favorites and let the shopping list take shape.</p>
        </div>
        <Link className="plan-button planner-discover-link" to="/">
          Find a recipe <span aria-hidden="true">→</span>
        </Link>
      </section>

      <div className="planner-layout">
        <section className="week-plan" aria-label="Meals by day">
          {days.map((day) => (
            <article className="day-card" key={day}>
              <div className="day-card-heading">
                <h2>{dayNames[day]}</h2>
                <span>
                  {plan[day].length}{' '}
                  {plan[day].length === 1 ? 'recipe' : 'recipes'}
                </span>
              </div>
              {plan[day].length > 0 ? (
                <ul className="planned-recipes">
                  {plan[day].map((recipe) => (
                    <li className="planned-recipe" key={recipe.id}>
                      <div>
                        <Link
                          className="planned-recipe-name"
                          to={`/recipe/${encodeURIComponent(recipe.id)}`}
                        >
                          {recipe.name}
                        </Link>
                        <p>
                          {recipe.ingredients.length > 0
                            ? recipe.ingredients.join(' · ')
                            : 'No ingredients listed'}
                        </p>
                      </div>
                      <button
                        aria-label={`Remove ${recipe.name} from ${dayNames[day]}`}
                        className="remove-plan-button"
                        onClick={() => removeRecipeFromPlan(day, recipe.id)}
                        type="button"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="day-empty">Nothing planned yet.</p>
              )}
            </article>
          ))}
        </section>

        <aside className="shopping-list" aria-labelledby="shopping-list-heading">
          <div className="shopping-list-heading">
            <div>
              <p className="eyebrow">READY FOR THE MARKET</p>
              <h2 id="shopping-list-heading">Shopping list</h2>
            </div>
            <span className="shopping-count">{shoppingList.length}</span>
          </div>
          {shoppingList.length > 0 ? (
            <ul>
              {shoppingList.map((ingredient) => (
                <li key={ingredient}>
                  <span className="shopping-check" aria-hidden="true">
                    +
                  </span>
                  {ingredient}
                </li>
              ))}
            </ul>
          ) : (
            <div className="shopping-empty">
              <span aria-hidden="true">🧺</span>
              <p>Your list will appear here as you plan meals.</p>
              <Link className="text-button" to="/">
                Browse recipes
              </Link>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}

export default PlannerPage
