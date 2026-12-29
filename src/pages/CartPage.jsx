import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../features/cart/CartItem";
import CartSummary from "../features/cart/CartSummary";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Button from "../components/ui/Button";

const INITIAL_MOCK_CART = [
  { id: 1, titre: "Sac en cuir", prix: 89000, stock: 6, quantite: 1, image: "" },
  { id: 2, titre: "Tajine décoratif", prix: 34900, stock: 12, quantite: 2, image: "" },
  { id: 3, titre: "Savon à l'argan", prix: 4500, stock: 8, quantite: 3, image: "" },
];

export default function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState(INITIAL_MOCK_CART);
  const [promo, setPromo] = useState(null);
  const [itemASupprimer, setItemASupprimer] = useState(null);

  const nbArticles = items.reduce((acc, i) => acc + i.quantite, 0);

  function handleChangeQty(id, quantite) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantite } : i))
    );
  }

  function confirmerSuppression() {
    if (!itemASupprimer) return;
    setItems((prev) => prev.filter((i) => i.id !== itemASupprimer.id));
    setItemASupprimer(null);
  }

  return (
    <section className="cart-page">
      <h1>Mon panier ({nbArticles} articles)</h1>

      {items.length === 0 ? (
        <div className="empty-box">
          <h2>Votre panier est vide</h2>
          <p>Ajoutez des créations artisanales pour démarrer votre commande.</p>
          <Button onClick={() => navigate("/produits")}>Découvrir nos produits</Button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQty={handleChangeQty}
                onRequestRemove={setItemASupprimer}
              />
            ))}
            <p className="cart-note">
              « + » désactivé quand quantité = stock ; « − » à 1 demande confirmation de suppression
            </p>
            <Button variant="secondary" onClick={() => navigate("/produits")}>
              ← Continuer mes achats
            </Button>
          </div>

          <CartSummary
            items={items}
            promo={promo}
            onApplyPromo={setPromo}
            onRemovePromo={() => setPromo(null)}
          />
        </div>
      )}

      <ConfirmDialog
        ouverte={Boolean(itemASupprimer)}
        message={
          itemASupprimer
            ? `Retirer « ${itemASupprimer.titre} » du panier ?`
            : "Êtes-vous sûr ?"
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setItemASupprimer(null)}
      />
    </section>
  );
}