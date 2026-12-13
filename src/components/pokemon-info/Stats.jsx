const MAX_STAT_VALUE = 255;

const statColours = {
  hp: "bg-[#d4a18e]",
  attack: "bg-[#5e857d]",
  defense: "bg-[#e27258]",
  "special-attack": "bg-[#b4d6d9]",
  "special-defense": "bg-[#ffb8b8]",
  speed: "bg-[#ffcc32]",
};

const statLabels = {
  hp: "HP",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
};

function Stats({ stats }) {
  const total = stats.reduce((sum, s) => sum + s.base_stat, 0);

  return (
    <div className="max-w-lg p-4 bg-[#f0e8d9] border-[#d0c7b6] shadow-lg rounded-md w-full">
      <h2 className="text-2xl font-semibold mb-4">Base Stats</h2>
      <ul>
        {stats.map(({ stat, base_stat }) => (
          <li key={stat.name} className="mb-2">
            <div className="flex justify-between mb-1">
              <span className="font-medium capitalize">
                {statLabels[stat.name] ?? stat.name}
              </span>
              <span>{base_stat}</span>
            </div>
            <div className="bg-[#c7bfaf] h-4 rounded-full">
              <div
                className={`h-full ${statColours[stat.name] ?? "bg-gray-500"} rounded-full`}
                style={{ width: `${(base_stat / MAX_STAT_VALUE) * 100}%` }}
              ></div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-between mt-3 font-semibold">
        <span>Total</span>
        <span>{total}</span>
      </div>
    </div>
  );
}

export default Stats;
