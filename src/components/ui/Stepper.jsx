export default function Stepper({ etapes = [], etapeCourante = 0 }) {
  return (
    <ol className="stepper" aria-label="Étapes de la commande">
      {etapes.map((label, index) => {
        const estActive = index === etapeCourante;
        const estTerminee = index < etapeCourante;
        return (
          <li
            key={label}
            className={`stepper__step ${estActive ? "is-active" : ""} ${
              estTerminee ? "is-done" : ""
            }`}
            aria-current={estActive ? "step" : undefined}
          >
            <span className="stepper__circle">{estTerminee ? "✓" : index + 1}</span>
            <span className="stepper__label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}