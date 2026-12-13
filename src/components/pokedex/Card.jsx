import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { getTypeColour } from "../../utils/typeColours";
import { API_URL, formatName, spriteUrl } from "../../utils/pokeapi";

function Card({ pokemon }) {
  // Details are only needed for the card colour, so they load per card.
  const { data } = useFetch(`${API_URL}/pokemon/${pokemon.id}`);
  const typeColour = getTypeColour(data?.types[0]?.type.name);

  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      style={{ backgroundColor: typeColour }}
      className="border-4 border-[#7E9384] rounded-lg p-2 m-1 sm:m-2 flex flex-col items-center text-center no-underline transition-transform duration-200 transform hover:scale-105"
    >
      <img
        src={spriteUrl(pokemon.id)}
        alt={pokemon.name}
        loading="lazy"
        className="w-full h-28 sm:h-36 object-contain"
      />
      <p className="mt-2 font-medium capitalize break-words">
        {formatName(pokemon.name)} #{pokemon.id}
      </p>
    </Link>
  );
}

export default Card;
