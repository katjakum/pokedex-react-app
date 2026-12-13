export const API_URL = "https://pokeapi.co/api/v2";

// All Pokémon from Generation 1-9. Ids above this are alternate forms.
export const MAX_POKEMON_ID = 1025;

export const spriteUrl = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

// PokéAPI urls end with the resource id, e.g. ".../pokemon/25/"
export const idFromUrl = (url) => Number(url.split("/").filter(Boolean).pop());

export const formatName = (name) => name.replaceAll("-", " ");
