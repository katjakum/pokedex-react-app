import { useId, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { formatName } from "../../utils/pokeapi";

const MAX_SUGGESTIONS = 8;

// A search field with suggestions, instead of a very long dropdown.
function AbilitySearch({ abilities, value, onChange }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);

  const suggestions = useMemo(() => {
    const term = query.trim().toLowerCase().replaceAll(" ", "-");
    return abilities
      .filter((a) => a.name.includes(term))
      .sort((a, b) => a.name.indexOf(term) - b.name.indexOf(term) || a.name.localeCompare(b.name))
      .slice(0, MAX_SUGGESTIONS);
  }, [abilities, query]);

  const select = (name) => {
    onChange(name);
    setQuery("");
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlighted((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && open && suggestions[highlighted]) {
      e.preventDefault();
      select(suggestions[highlighted].name);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="flex flex-col relative">
      <label htmlFor={id} className="font-semibold mb-1">
        Ability:
      </label>

      {value ? (
        <div className="p-2 bg-white border border-gray-300 rounded-md flex items-center justify-between">
          <span className="capitalize">{formatName(value)}</span>
          <button onClick={() => onChange("")} aria-label="Clear ability filter">
            <FontAwesomeIcon icon={faXmark} className="text-xl" />
          </button>
        </div>
      ) : (
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          className="p-2 border border-gray-300 rounded-md"
          placeholder="Type an ability, e.g. levitate"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setHighlighted(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={handleKeyDown}
        />
      )}

      {open && !value && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg overflow-hidden"
        >
          {suggestions.length === 0 ? (
            <li className="p-2 text-gray-500">No abilities found</li>
          ) : (
            suggestions.map((a, i) => (
              <li
                key={a.name}
                role="option"
                aria-selected={i === highlighted}
                // mousedown runs before the input loses focus
                onMouseDown={(e) => {
                  e.preventDefault();
                  select(a.name);
                }}
                onMouseEnter={() => setHighlighted(i)}
                className={`p-2 cursor-pointer capitalize ${i === highlighted ? "bg-[#d9e4de]" : ""}`}
              >
                {formatName(a.name)}
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default AbilitySearch;
