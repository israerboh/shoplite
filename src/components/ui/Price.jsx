import { formatPrix } from "../../utils/formatPrix";

export default function Price({ centimes, barre = null, className = "" }) {
  return (
    <span className={`price ${className}`.trim()}>
      <span className="price__current">{formatPrix(centimes)}</span>
      {barre !== null && (
        <span className="price__old">{formatPrix(barre)}</span>
      )}
    </span>
  );
}