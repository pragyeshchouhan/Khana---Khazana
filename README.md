
# Khana Khazana

A recipe app for your family's best dishes. Every recipe carries the name of the person who made it and the story behind it, so the food and the family stay together.

Built for the **Embarko** hackathon.

**Live demo:** [ADD YOUR VERCEL / NETLIFY LINK]

![Home page](screenshots/home.png)

## Why this app

Most recipe sites are generic. Khana Khazana is about the dishes your family actually cooks: Nani's special, Papa's Sunday breakfast. Each recipe shows who made it and why it matters.

## Features

- **Recipe collection:** big photo cards with search and category filter
- **Family touch:** "Made by" and "Story behind this dish" on every recipe
- **Recipe detail:** ingredients, numbered steps, cooking time
- **Servings changer:** change servings and all ingredient quantities update
- **Shopping list:** add a recipe's ingredients, duplicates merge, tick off items, clear all
- **Cook mode:** one step at a time with large text
- **Favorites:** save and filter your favorite dishes
- **Add recipe:** form with photo upload
- **Mobile first:** designed for use with one hand in the kitchen
- **Saved in your browser:** recipes, favorites and shopping list stay after refresh

## Screenshots

| Home | Recipe detail | Shopping list |
| --- | --- | --- |
| ![Home](screenshots/home.png) | ![Detail](screenshots/detail.png) | ![Shopping list](screenshots/shopping-list.png) |

## Tech stack

- React
- Tailwind CSS
- Animate UI (animations)
- Browser local storage (no backend, no login)

## Run it locally

You need Node.js installed.

```bash
git clone https://github.com/Pragyesh-Chouhan/khana-khazana.git
cd khana-khazana
npm install
npm run dev
```

Then open the local link shown in the terminal.

To make a production build:

```bash
npm run build
```

## Project structure

```
khana-khazana/
├── public/images/    # recipe photos
├── src/              # components, pages, data
└── README.md
```

## Limitations

- Data is stored only in your browser. Clearing browser data deletes your recipes.
- No accounts, so recipes cannot be shared between family members' devices yet.

## Future ideas

- Family accounts so everyone can add and share recipes
- Print-friendly recipe cards
- Voice control in cook mode

## How it was built

Designed and directed by me. Code was generated with AI assistance (Antigravity) and then reviewed, tested and edited by me.

## Author

**Pragyesh Chouhan**
[GitHub](https://github.com/Pragyesh-Chouhan) · [LinkedIn](https://linkedin.com/in/pragyesh-chouhan)
