import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MagnifyingGlass } from "react-loader-spinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import useFetch from "../../hooks/useFetch";
import { API_URL, MAX_POKEMON_ID, idFromUrl } from "../../utils/pokeapi";
import Filter from "./Filter";
import List from "./List";
import Pagination from "./Pagination";

const PAGE_SIZE = 40;

// Returns the ids found in a type, ability or generation response,
// or null when that filter is not in use.
function idsFrom(data, key, getUrl) {
  if (!data) return null;
  return new Set(data[key].map((item) => idFromUrl(getUrl(item))));
}

function Pokedex() {
  // Filters live in the url, so they survive going to a Pokémon and back.
  const [params, setParams] = useSearchParams();
  const searchTerm = params.get("q") ?? "";
  const typeFilter = params.get("type") ?? "";
  const generationFilter = params.get("gen") ?? "";
  const abilityFilter = params.get("ability") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const updateParam = (key, value) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        if (key !== "page") next.delete("page"); // new filter starts from page 1
        return next;
      },
      { replace: key === "q" }
    );
  };

  // One request for the names and ids of all Pokémon. Details are only
  // loaded for the cards on the current page.
  const list = useFetch(`${API_URL}/pokemon?limit=${MAX_POKEMON_ID}`);
  const types = useFetch(`${API_URL}/type`);
  const generations = useFetch(`${API_URL}/generation`);
  const abilities = useFetch(`${API_URL}/ability?limit=500`);

  const typeData = useFetch(typeFilter && `${API_URL}/type/${typeFilter}`);
  const generationData = useFetch(
    generationFilter && `${API_URL}/generation/${generationFilter}`
  );
  const abilityData = useFetch(
    abilityFilter && `${API_URL}/ability/${abilityFilter}`
  );

  const allPokemon = useMemo(
    () =>
      (list.data?.results ?? []).map((p) => ({
        name: p.name,
        id: idFromUrl(p.url),
      })),
    [list.data]
  );

  // Filter the whole list first and only then split it into pages,
  // so search and filters always find Pokémon from every page.
  const filteredPokemon = useMemo(() => {
    const filterSets = [
      idsFrom(typeData.data, "pokemon", (p) => p.pokemon.url),
      idsFrom(abilityData.data, "pokemon", (p) => p.pokemon.url),
      idsFrom(generationData.data, "pokemon_species", (s) => s.url),
    ].filter(Boolean);
    const term = searchTerm.trim().toLowerCase();

    return allPokemon.filter(
      (p) =>
        p.name.includes(term) &&
        filterSets.every((ids) => ids.has(p.id))
    );
  }, [allPokemon, searchTerm, typeData.data, abilityData.data, generationData.data]);

  const totalPages = Math.max(1, Math.ceil(filteredPokemon.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagePokemon = filteredPokemon.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const filtersLoading =
    typeData.loading || generationData.loading || abilityData.loading;

  if (list.loading) {
    return (
      <div className="bg-[#90a399] flex flex-col items-center justify-center text-center h-screen">
        <MagnifyingGlass color="#706362" glassColor="#d3e0ed" />
        <p>Searching for Pokémon...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#aac1b5] min-h-screen pb-8">
      <div className="px-6 p-4 flex items-center gap-4">
        <Link to="/" aria-label="Back to start">
          <FontAwesomeIcon
            icon={faArrowLeft}
            className="text-2xl transition-transform duration-200 transform hover:scale-110"
          />
        </Link>
      </div>

      <Filter
        searchTerm={searchTerm}
        setSearchTerm={(value) => updateParam("q", value)}
        types={types.data?.results ?? []}
        generations={generations.data?.results ?? []}
        abilities={abilities.data?.results ?? []}
        typeFilter={typeFilter}
        setTypeFilter={(value) => updateParam("type", value)}
        generationFilter={generationFilter}
        setGenerationFilter={(value) => updateParam("gen", value)}
        abilityFilter={abilityFilter}
        setAbilityFilter={(value) => updateParam("ability", value)}
      />

      {list.error ? (
        <p className="text-xl text-center">
          Could not load Pokémon right now. Please try again later.
        </p>
      ) : filtersLoading ? (
        <p className="text-xl text-center">Loading...</p>
      ) : (
        <>
          <p className="text-center mb-2">
            {filteredPokemon.length} Pokémon found
          </p>
          <List pokemon={pagePokemon} />
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={(p) => {
              updateParam("page", p > 1 ? String(p) : "");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </>
      )}
    </div>
  );
}

export default Pokedex;
