import { formatName, idFromUrl } from "../../utils/pokeapi";
import AbilitySearch from "./AbilitySearch";

// Types that no Pokémon has.
const HIDDEN_TYPES = ["unknown", "shadow", "stellar"];

const formatGeneration = (name) =>
  name.replace(/^generation-(\w+)$/, (_, num) => `Generation ${num.toUpperCase()}`);

function Select({ id, label, value, onChange, options, format = formatName }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="font-semibold mb-1">
        {label}:
      </label>
      <select
        id={id}
        className="p-2 border border-gray-300 rounded-md capitalize"
        onChange={(e) => onChange(e.target.value)}
        value={value}
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.name} value={option.name}>
            {format(option.name)}
          </option>
        ))}
      </select>
    </div>
  );
}

function Filter({
  searchTerm,
  setSearchTerm,
  types,
  generations,
  abilities,
  typeFilter,
  setTypeFilter,
  generationFilter,
  setGenerationFilter,
  abilityFilter,
  setAbilityFilter,
}) {
  return (
    <div className="container px-4 pb-4 mx-auto">
      <div className="mb-4">
        <input
          className="p-2 w-full border border-gray-300 rounded-md"
          type="search"
          aria-label="Search Pokémon by name"
          placeholder="Search Pokémon by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          id="type-filter"
          label="Type"
          value={typeFilter}
          onChange={setTypeFilter}
          options={types.filter((t) => !HIDDEN_TYPES.includes(t.name))}
        />
        <Select
          id="generation-filter"
          label="Generation"
          value={generationFilter}
          onChange={setGenerationFilter}
          options={generations}
          format={formatGeneration}
        />
        <AbilitySearch
          // Ids above 10000 are abilities that no Pokémon uses.
          abilities={abilities.filter((a) => idFromUrl(a.url) < 10000)}
          value={abilityFilter}
          onChange={setAbilityFilter}
        />
      </div>
    </div>
  );
}

export default Filter;
