import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Price from "../../components/ui/Price";
import { formatPrix } from "../../utils/formatPrix";

const SEUIL_LIVRAISON_GRATUITE = 50000;
const FRAIS_LIVRAISON = 3500;

export default function CartSummary({
  items = [],
  promo = null,
  onApplyPromo,
  onRemovePromo,
  afficherBouton = true,
}) {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [erreurPromo, setErreurPromo] = useState("");

  const sousTotal = items.reduce((acc, i) => acc + i.prix * i.quantite, 0);
  const livraison =
    sousTotal === 0 || sousTotal >= SEUIL_LIVRAISON_GRATUITE ? 0 : FRAIS_LIVRAISON;
  const remise = promo ? Math.round((sousTotal * promo.pourcentage) / 100) : 0;
  const total = Math.max(0, sousTotal + livraison - remise);
  const manqueLivraison = Math.max(0, SEUIL_LIVRAISON_GRATUITE - sousTotal);

  function handlePromoSubmit(e) {
    e.preventDefault();
    const propre = code.trim().toUpperCase();
    if (!propre) {
      setErreurPromo("Saisissez un code promo.");
      return;
    }
    if (propre === "ETUDIANT10") {
      setErreurPromo("");
      onApplyPromo?.({ code: "ETUDIANT10", pourcentage: 10 });
    } else {
      setErreurPromo("Code promo invalide ou inactif.");
    }
  }

  return (
    <aside className="cart-summary">
      <h2>Récapitulatif</h2>

      <div className="summary-row">
        <span>Sous-total</span>
        <Price centimes={sousTotal} />
      </div>

      <div className="summary-row">
        <span>Livraison</span>
        <span>{livraison === 0 ? "Gratuite" : <Price centimes={livraison} />}</span>
      </div>

      {promo && (
        <div className="summary-row summary-row--promo">
          <span>
            Remise ({promo.pourcentage}%){" "}
            <button type="button" className="link-btn" onClick={onRemovePromo}>
              Retirer
            </button>
          </span>
          <span>−{formatPrix(remise)}</span>
        </div>
      )}

      <form className="promo-form" onSubmit={handlePromoSubmit}>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Code promo"
          aria-label="Code promo"
        />
        <Button type="submit" variant="secondary" size="sm">
          Appliquer
        </Button>
      </form>
      {erreurPromo && <p className="field-error">{erreurPromo}</p>}

      <div className="summary-total">
        <span>Total TTC</span>
        <Price centimes={total} />
      </div>

      {afficherBouton && (
        <Button onClick={() => navigate("/commande")} disabled={items.length === 0}>
          Passer la commande
        </Button>
      )}

      {sousTotal > 0 && manqueLivraison > 0 && (
        <p className="delivery-hint">
          Plus que {formatPrix(manqueLivraison)} pour la livraison gratuite
        </p>
      )}
    </aside>
  );
}