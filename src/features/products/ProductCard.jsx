import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Price from "../../components/ui/Price";
import RatingStars from "../../components/ui/RatingStars";

export default function ProductCard({ produit, onAdd, onToggleFav, isFav = false }) {
  const enRupture = produit.stock === 0;
  const imagePrincipale =
    produit.images?.[0] || `https://picsum.photos/seed/${produit.id}/600/600`;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/produits/${produit.id}`}>
          <img
            src={imagePrincipale}
            alt={produit.titre}
            className="product-card__img"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          className={`product-card__fav ${isFav ? "is-active" : ""}`}
          onClick={() => onToggleFav?.(produit.id)}
          aria-pressed={isFav}
          aria-label={`Ajouter ${produit.titre} aux favoris`}
        >
          {isFav ? "♥" : "♡"}
        </button>

        {enRupture && (
          <Badge color="danger" className="product-card__badge">
            Rupture
          </Badge>
        )}
      </div>

      <div className="product-card__body">
        <Link to={`/produits/${produit.id}`} className="product-card__title">
          {produit.titre}
        </Link>

        <RatingStars note={produit.note} nbAvis={produit.nbAvis} />

        <div className="product-card__footer">
          <Price centimes={produit.prix} />
          <Button
            size="sm"
            disabled={enRupture}
            onClick={() => onAdd?.(produit)}
          >
            {enRupture ? "Rupture" : "Ajouter"}
          </Button>
        </div>
      </div>
    </article>
  );
}