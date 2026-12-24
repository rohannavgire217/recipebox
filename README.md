# The Cozy Table

A small, responsive recipe collection built with React and Vite. Each recipe is
stored in `src/data/recipes.js` and rendered as a card through reusable
components.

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

## Build and lint

```sh
npm run build
npm run lint
```
