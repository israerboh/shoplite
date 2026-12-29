export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  onClick,
  children,
  className = "",
}) {
  const estDesactive = disabled || loading;

  return (
    <button
      type={type}
      disabled={estDesactive}
      aria-busy={loading}
      onClick={onClick}
      className={`btn btn--${variant} btn--${size} ${className}`.trim()}
    >
      {loading && <span className="btn__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}