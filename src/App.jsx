import Header from './components/Header.jsx'
import RecipeCard from './components/RecipeCard.jsx'
import recipes from './data/recipes.js'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main className="page-content">
        <section className="intro" aria-labelledby="recipes-heading">
          <p className="eyebrow">A LITTLE INSPIRATION FOR YOUR TABLE</p>
          <div className="intro-copy">
            <h1 id="recipes-heading">Good food, no fuss.</h1>
            <p>
              Tried-and-loved recipes for whatever kind of day you&apos;re having.
            </p>
          </div>
          <p className="recipe-count">
            <span>{String(recipes.length).padStart(2, '0')}</span> recipes to
            make
          </p>
        </section>

        <section className="recipe-grid" aria-label="Recipe collection">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </section>
      </main>
      <footer className="page-footer">
        <span>Made for the everyday table.</span>
        <span>Good things take a little olive oil.</span>
      </footer>
    </>
  )
}

export default App
