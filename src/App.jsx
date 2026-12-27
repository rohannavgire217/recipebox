import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout.jsx'
import PlannerProvider from './context/PlannerProvider.jsx'
import HomePage from './pages/HomePage.jsx'
import PlannerPage from './pages/PlannerPage.jsx'
import RecipePage from './pages/RecipePage.jsx'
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
  useEffect(() => {
    window.localStorage.setItem('recipebox-theme', theme)
  }, [theme])

  return (
    <PlannerProvider>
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
            />
          }
        >
          <Route index element={<HomePage />} />
          <Route path="planner" element={<PlannerPage />} />
          <Route path="recipe/:id" element={<RecipePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </PlannerProvider>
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
