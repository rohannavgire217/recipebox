# RecipeBox

A responsive recipe collection and weekly meal planner built with React and
Vite. Save favourite recipes, plan meals across the week, and create a shopping
list from the ingredients you need.

## Run locally

```sh
npm install
npm run dev
```

## Add a recipe

Add an entry to `src/data/recipes.js` with a unique `id`, `name`, `category`,
`time` in minutes, `image` URL, and an `ingredients` array. The optional `veg`
boolean displays a vegetarian badge. The app maps over the recipe data, so new
entries appear automatically.

Search by recipe name, filter by meal category, prep time, or vegetarian
options, sort by cook time, show saved favourites, and select any card to see
its complete ingredient list.

The Explore real recipes section searches TheMealDB (starting with paneer).
Selecting an API recipe opens a React Router detail page with ingredients,
instructions, cuisine, and source links. Local recipes continue to work when
TheMealDB is unavailable.

## Weekly meal planner

Open **Meal planner** in the sidebar or visit `/planner`. From any recipe detail
page, choose a day and select **Add to plan**. The planner lets you remove meals
and automatically combines their ingredients into a duplicate-free shopping
list. Favourites and the plan are saved in browser `localStorage`.

## Screenshots

Screenshots are not included yet. Run `npm run dev` to view the responsive
recipe collection and weekly planner locally.

## Deploy

Build the app with `npm run build` and deploy the generated `dist/` directory
to Netlify or Vercel. The `public/_redirects` file enables Netlify fallback
routing for refreshing nested pages such as `/planner`.

## Build and lint

```sh
npm run build
npm run lint
npm test
```
