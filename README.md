# Sunlit Pantry | Everyday Recipes

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/Routing-React%20Router-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![TheMealDB](https://img.shields.io/badge/API-TheMealDB-F59E0B)](https://www.themealdb.com/)

A responsive recipe discovery and weekly meal planning app built with React,
Vite, and React Router. Search live recipes with TheMealDB, save favourites,
plan meals across the week, and build a shopping list. Favourites and plans
persist in `localStorage`.

- **Live demo:** Not deployed yet
- **Repository:** [rohannavgire217/recipebox](https://github.com/rohannavgire217/recipebox)

## Screenshots

Screenshots are not included yet. Add desktop and mobile captures under
`docs/screenshots/` and link them here when available.

## Features

- **Recipe discovery:** Search TheMealDB (initially showing paneer results) and
  filter recipes by category. The local collection also supports cooking-time,
  vegetarian, and saved-favourites filters.
- **Recipe details:** Open `/recipe/:id` for ingredients, instructions, cuisine,
  and source links. API recipes show loading, empty, and error states.
- **Weekly meal planner:** Add recipes to any day from a recipe detail page,
  remove them from `/planner`, and view the week's meals.
- **Shopping list:** Combine the week's ingredients into one list with
  case-insensitive duplicate removal.
- **Persistent state:** React Context shares favourites and the weekly plan
  without prop chains; `localStorage` keeps them across browser sessions.

## Project structure

```text
├── public/
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx
│   │   ├── Header.jsx
│   │   ├── IngredientList.jsx
│   │   └── RecipeCard.jsx
│   ├── context/
│   │   ├── plannerContext.js
│   │   ├── PlannerProvider.jsx
│   │   └── usePlanner.js
│   ├── data/
│   │   ├── filterRecipes.js
│   │   ├── filterRecipes.test.js
│   │   ├── mealDb.js
│   │   ├── mealDb.test.js
│   │   ├── shoppingList.js
│   │   └── shoppingList.test.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── PlannerPage.jsx
│   │   └── RecipePage.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── index.html
```

## Run locally

```sh
npm install
npm run dev
```

## Build and verify

```sh
npm run build
npm run lint
npm test
```

## Deploy

Build the app with `npm run build` and deploy the generated `dist/` directory.

- **Netlify:** Use `npm run build` as the build command and `dist` as the
  publish directory. `public/_redirects` configures the SPA fallback so
  refreshing `/planner` or a recipe route serves the app.
- **Vercel:** Import the repository, select the Vite preset, use `npm run build`
  as the build command, and set `dist` as the output directory. The root
  `vercel.json` rewrites app routes to `index.html` so direct navigation and
  refreshes on `/planner` and `/recipe/:id` work after deployment.
