import { getTypeColour } from "../../utils/typeColours";

function Type({ types }) {
  return (
    <ul className="my-4 flex justify-center">
      {types.map(({ type }) => (
        <li
          key={type.name}
          style={{ backgroundColor: getTypeColour(type.name) }}
          className="p-2 text-xl rounded mx-2 text-center capitalize"
        >
          {type.name}
        </li>
      ))}
    </ul>
  );
}

export default Type;
