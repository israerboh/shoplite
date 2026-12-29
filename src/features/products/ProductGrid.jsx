import ProductCard from "./ProductCard";

export default function ProductGrid({
  produits = [],
  chargement = false,
  favorisIds = [],
  onAdd,
  onToggleFav,
}) {
  if (chargement) {
    return (
      <div className="product-grid" aria-busy="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="skeleton-card" />
        ))}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          produit={produit}
          isFav={favorisIds.includes(produit.id)}
          onAdd={onAdd}
          onToggleFav={onToggleFav}
        />
      ))}
    </div>
  );
}