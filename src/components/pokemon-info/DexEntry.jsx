import useFetch from "../../hooks/useFetch";
import { API_URL } from "../../utils/pokeapi";

function DexEntry({ id }) {
  const { data: species, loading } = useFetch(`${API_URL}/pokemon-species/${id}`);
  if (loading) return <div>Loading...</div>;

  const dexEntry = species?.flavor_text_entries.find(
    (entry) => entry.language.name === "en"
  );
  if (!dexEntry) return null;

  return (
    <div className="max-w-lg mx-auto my-5 p-5 bg-[#f0e8d9] border-[#d0c7b6] rounded-md shadow-lg">
      <h3 className="text-2xl font-semibold mb-4">Pokédex Entry</h3>
      <p className="text-xl leading-relaxed">
        {dexEntry.flavor_text.replace(/[\n\f]/g, " ")}
      </p>
    </div>
  );
}

export default DexEntry;
