import { formatName } from "../../utils/pokeapi";

function Abilities({ abilities }) {
  return (
    <div className="max-w-md">
      <h3 className="text-2xl font-semibold">Abilities</h3>
      <ul className="list-disc list-inside">
        {abilities.map(({ ability, is_hidden }) => (
          <li key={ability.name} className="capitalize text-xl">
            {formatName(ability.name)}
            {is_hidden && <span className="text-base"> (hidden)</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Abilities;
