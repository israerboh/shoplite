import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { retirerFavori } from "../features/favorites/favoritesSlice";
import { ajouterAuPanier } from "../features/cart/cartSlice";
import { afficherToast } from "../features/ui/uiSlice";
import Price from "../components/ui/Price";
import Button from "../components/ui/Button";

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const favoris = useSelector((state) => state.favorites.items);

  function handleAdd(produit) {
    dispatch(ajouterAuPanier({ produit, quantite: 1 }));
    dispatch(
      afficherToast({ type: "succes", message: `« ${produit.titre} » ajouté au panier.` })
    );
  }

  if (favoris.length === 0) {
    return (
      <section className="empty-box">
        <h1>Mes favoris</h1>
        <p>Vous n&apos;avez pas encore enregistré de produit.</p>
        <Link to="/produits">
          <Button>Explorer le catalogue</Button>
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Mes favoris ({favoris.length})</h1>
      <div className="product-grid">
        {favoris.map((produit) => (
          <article key={produit.id} className="product-card">
            <div className="product-card__body">
              <Link to={`/produits/${produit.id}`} className="product-card__title">
                {produit.titre}
              </Link>
              <Price centimes={produit.prix} />
              <div className="product-detail__actions">
                <Button
                  size="sm"
                  disabled={produit.stock === 0}
                  onClick={() => handleAdd(produit)}
                >
                  {produit.stock === 0 ? "Rupture" : "Ajouter"}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => dispatch(retirerFavori(produit.id))}
                >
                  Retirer
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}