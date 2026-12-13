![image](img/banner.png)

# Pokédex

A responsive Pokédex web app built with React. Search and filter the first 493 Pokémon (Generations 1–4) and open any of them to see their Pokédex entry, abilities, size and base stats. All data comes from [PokéAPI](https://pokeapi.co/).

<!-- Live demo: add the link here once it is deployed, e.g. **[Live demo](https://your-app.vercel.app)** -->

## Screenshots

| Pokédex | Pokémon details | Mobile |
| --- | --- | --- |
| ![Pokédex list](img/screenshots/pokedex.png) | ![Pokémon details](img/screenshots/details.png) | ![Mobile view](img/screenshots/mobile.png) |

## Features
- Search Pokémon by name
- Filter by type, generation and ability, and combine filters
- Pagination that works together with search and filters
- Filters and page are kept in the URL, so they stay when you go back from a Pokémon or share a link
- Details page with Pokédex entry, abilities, height, weight and base stats
- Responsive design for mobile and desktop

**Currently this app only has Pokémon up to Generation 4.**

## Tech stack
- **React 18** with **Vite**
- **React Router** for routing
- **Tailwind CSS** for styling
- **Axios** for requests to PokéAPI
- **Font Awesome** for icons and **React Loader Spinner** for loading indicators

## How it works
- The list page loads the names of all Pokémon in one request. Filters use PokéAPI's type, ability and generation endpoints, so search and filters run over the whole list before it is split into pages.
- Details are only loaded for the cards on the current page, and the `useFetch` hook caches responses, so each Pokémon is fetched once.

## Getting Started
Make sure you have [Node.js](https://nodejs.org/en) installed.

```bash
git clone https://github.com/katjakum/pokedex-react-app.git
cd pokedex-react-app
npm install
npm run dev
```

Other scripts:
- `npm run build` builds the app for production
- `npm run lint` checks the code with ESLint

## Project structure
```
src/
├── components/
│   ├── introduction/   # start page
│   ├── pokedex/        # list, cards, filters and pagination
│   └── pokemon-info/   # details page sections
├── hooks/useFetch.js   # data fetching with caching
└── utils/              # PokéAPI helpers and type colours
```
