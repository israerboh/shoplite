export default function QuantitySelector({ value = 1, min = 1, max = 99, onChange }) {
  const maxSafe = Math.max(min, max);
  const disabled = max <= 0;

  return (
    <div className="qty-selector" role="group" aria-label="Quantité">
      <button
        type="button"
        onClick={() => onChange?.(Math.max(min, value - 1))}
        disabled={disabled || value <= min}
        aria-label="Diminuer la quantité"
      >
        −
      </button>
      <span className="qty-selector__value">{disabled ? 0 : value}</span>
      <button
        type="button"
        onClick={() => onChange?.(Math.min(maxSafe, value + 1))}
        disabled={disabled || value >= maxSafe}
        aria-label="Augmenter la quantité"
      >
        +
      </button>
    </div>
  );
}