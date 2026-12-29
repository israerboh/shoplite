export default function RatingStars({ note = 0, nbAvis = 0 }) {
  const pleines = Math.floor(note);
  const aDemie = note - pleines >= 0.5;
  const vides = 5 - pleines - (aDemie ? 1 : 0);

  return (
    <span className="rating" aria-label={`Note ${note} sur 5`}>
      <span className="rating__stars" aria-hidden="true">
        {"★".repeat(Math.max(0, pleines))}
        {aDemie ? "⯨" : ""}
        {"☆".repeat(Math.max(0, vides))}
      </span>
      <span className="rating__count">({nbAvis})</span>
    </span>
  );
}