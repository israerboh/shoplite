
import { useEffect } from "react";

export default function Modal({ ouverte, titre, onFermer, children }) {
  useEffect(() => {
    if (!ouverte) return;
    function onKeyDown(e) {
      if (e.key === "Escape") onFermer?.();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ouverte, onFermer]);

  if (!ouverte) return null;

  return (
    <div className="modal-backdrop" onClick={onFermer} role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{titre}</h2>
          <button type="button" onClick={onFermer} aria-label="Fermer">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}