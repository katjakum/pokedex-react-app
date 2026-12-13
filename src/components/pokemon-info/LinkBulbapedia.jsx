function LinkBulbapedia({ name }) {
  const link = `https://bulbapedia.bulbagarden.net/wiki/${name}_(Pokémon)`;
  return (
    <p>
      If you are interested in learning more about{" "}
      <span className="capitalize">{name}</span>, I recommend checking out{" "}
      <a
        className="underline underline-offset-4"
        href={link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <strong>Bulbapedia</strong>
      </a>{" "}
      for more information!
    </p>
  );
}

export default LinkBulbapedia;
