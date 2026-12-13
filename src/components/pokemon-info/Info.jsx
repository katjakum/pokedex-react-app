import { useParams, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import useFetch from "../../hooks/useFetch";
import { API_URL, spriteUrl, formatName } from "../../utils/pokeapi";
import Abilities from "./Abilities";
import HeightWeight from "./HeightWeight";
import Type from "./Type";
import Stats from "./Stats";
import DexEntry from "./DexEntry";
import LinkBulbapedia from "./LinkBulbapedia";

function Info() {
  const { id } = useParams();
  const navigate = useNavigate();
  // The Pokémon is fetched once here and passed down to each section.
  const { data: pokemon, loading, error } = useFetch(`${API_URL}/pokemon/${id}`);

  // Go back to the list with the same filters and page, if we came from it.
  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/pokedex");
  };

  const backButton = (
    <button onClick={goBack} aria-label="Back to the Pokédex">
      <FontAwesomeIcon
        icon={faArrowLeft}
        className="text-2xl transition-transform duration-200 transform hover:scale-110"
      />
    </button>
  );

  if (loading)
    return (
      <div className="text-center flex items-center justify-center text-lg bg-[#aac1b5] h-screen">
        Loading... Please wait
      </div>
    );

  if (error || !pokemon)
    return (
      <div className="bg-[#aac1b5] min-h-screen p-6">
        {backButton}
        <p className="text-center text-xl mt-10">Pokémon not found</p>
      </div>
    );

  return (
    <div className="p-3 bg-[#aac1b5] min-h-screen">
      <div className="px-6 pt-4">{backButton}</div>

      <div className="text-center">
        <h1 className="text-3xl font-bold capitalize">
          {formatName(pokemon.name)} #{pokemon.id}
        </h1>

        <img
          src={spriteUrl(pokemon.id)}
          alt={pokemon.name}
          className="my-4 w-64 h-64 mx-auto bg-[#f0e8d9] rounded-full"
        />

        <div className="rounded-top p-5 sm:p-10">
          <Type types={pokemon.types} />

          <div className="mt-4 mb-6">
            <DexEntry id={pokemon.id} />
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-4 mb-6 max-w-lg mx-auto my-5 p-5 bg-[#f0e8d9] border-[#d0c7b6] rounded-md shadow-lg">
            <Abilities abilities={pokemon.abilities} />
            <HeightWeight height={pokemon.height} weight={pokemon.weight} />
          </div>

          <div className="flex justify-center mt-4 mb-6">
            <Stats stats={pokemon.stats} />
          </div>

          <LinkBulbapedia name={pokemon.name} />
        </div>
      </div>
    </div>
  );
}

export default Info;
