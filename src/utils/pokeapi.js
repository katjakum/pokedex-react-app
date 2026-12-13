export const API_URL = "https://pokeapi.co/api/v2";

// Only Pokémon from Generation 1-4 are included.
export const MAX_POKEMON_ID = 493;

export const spriteUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

// PokéAPI urls end with the resource id, e.g. ".../pokemon/25/"
export const idFromUrl = (url) => Number(url.split("/").filter(Boolean).pop());

export const formatName = (name) => name.replaceAll("-", " ");
