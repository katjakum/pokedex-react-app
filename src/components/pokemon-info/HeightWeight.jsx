// PokéAPI gives height in decimetres and weight in hectograms.
function HeightWeight({ height, weight }) {
  const heightCm = height * 10;
  const totalInches = Math.round(heightCm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  const weightKg = weight / 10;
  const weightLbs = (weightKg * 2.20462).toFixed(1);

  return (
    <div className="max-w-md flex flex-wrap justify-center gap-4">
      <div>
        <h3 className="text-2xl font-semibold">Height:</h3>
        <p className="text-xl">
          {heightCm} cm / {feet}&apos;{inches}&quot;
        </p>
      </div>
      <div>
        <h3 className="text-2xl font-semibold">Weight:</h3>
        <p className="text-xl">
          {weightKg} kg / {weightLbs} lbs
        </p>
      </div>
    </div>
  );
}

export default HeightWeight;
