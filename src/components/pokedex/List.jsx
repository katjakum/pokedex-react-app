import Card from "./Card";

function List({ pokemon }) {
  if (pokemon.length === 0) {
    return <div className="text-xl text-center">Try another search!</div>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-w-5xl mx-auto px-2">
      {pokemon.map((p) => (
        <Card key={p.id} pokemon={p} />
      ))}
    </div>
  );
}

export default List;
