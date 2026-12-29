import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fermerDrawer } from "./uiSlice";
import { selectItems, selectSousTotal } from "../cart/cartSelectors";
import Button from "../../components/ui/Button";
import Price from "../../components/ui/Price";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const ouvert = useSelector((state) => state.ui.drawerOuvert);
  const items = useSelector(selectItems);
  const sousTotal = useSelector(selectSousTotal);

  useEffect(() => {
    if (!ouvert) return;
    function onKeyDown(e) {
      if (e.key === "Escape") dispatch(fermerDrawer());
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ouvert, dispatch]);

  if (!ouvert) return null;

  function allerVers(chemin) {
    dispatch(fermerDrawer());
    navigate(chemin);
  }

  return (
    <div
      className="drawer-backdrop"
      onClick={() => dispatch(fermerDrawer())}
      role="presentation"
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Aperçu du panier"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h2>Mon panier</h2>
          <button
            type="button"
            onClick={() => dispatch(fermerDrawer())}
            aria-label="Fermer le tiroir"
          >
            ×
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="drawer-empty">Votre panier est vide.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="drawer-item">
                <div>
                  <strong>{item.titre}</strong>
                  <div className="drawer-meta">Qté : {item.quantite}</div>
                </div>
                <Price centimes={item.prix * item.quantite} />
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="summary-row">
            <span>Sous-total</span>
            <Price centimes={sousTotal} />
          </div>
          <Button variant="secondary" onClick={() => allerVers("/panier")}>
            Voir le panier
          </Button>
          <Button disabled={items.length === 0} onClick={() => allerVers("/commande")}>
            Commander
          </Button>
        </div>
      </aside>
    </div>
  );
}