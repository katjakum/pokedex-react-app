export const typeColours = {
  normal: "#DCDBD4",
  fire: "#FAC799",
  water: "#BFD9FF",
  electric: "#F5F6CE",
  grass: "#D9DECB",
  ice: "#D3DBDD",
  fighting: "#DE8F4E",
  poison: "#AC8D94",
  ground: "#C9BDA5",
  flying: "#BED6DC",
  psychic: "#E3AFB4",
  bug: "#E7E6BA",
  rock: "#F3E2CE",
  ghost: "#B4A3C4",
  dragon: "#7C7D9D",
  dark: "#959293",
  steel: "#DADAD9",
  fairy: "#F0D5C9",
};

export const DEFAULT_COLOUR = "#E5E2DA";

export const getTypeColour = (type) => typeColours[type] ?? DEFAULT_COLOUR;
