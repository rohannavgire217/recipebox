import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import RecipePage from './pages/RecipePage.jsx'
import recipes from './data/recipes.js'
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('recipebox-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })
  const [favourites, setFavourites] = useState([])

  useEffect(() => {
    window.localStorage.setItem('recipebox-theme', theme)
  }, [theme])

  function toggleFavourite(recipeId) {
    setFavourites((currentFavourites) =>
      currentFavourites.includes(recipeId)
        ? currentFavourites.filter((id) => id !== recipeId)
        : [...currentFavourites, recipeId],
    )
  }

  return (
    <Routes>
      <Route
        element={
          <DashboardLayout
            theme={theme}
            onToggleTheme={() =>
              setTheme((currentTheme) =>
                currentTheme === 'light' ? 'dark' : 'light',
              )
            }
            favouriteCount={favourites.length}
          />
        }
      >
        <Route
          index
          element={
            <HomePage
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
            />
          }
        />
        <Route
          path="recipe/:id"
          element={
            <RecipePage
              localRecipes={recipes}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

function NotFound() {
  return (
    <main className="dashboard-content recipe-page">
      <section className="empty-state">
        <h1>We couldn&apos;t find that recipe.</h1>
        <p>It may have moved, or the link may be out of date.</p>
      </section>
    </main>
  )
}

export default App
