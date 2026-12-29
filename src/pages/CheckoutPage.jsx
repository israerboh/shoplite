import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Stepper from "../components/ui/Stepper";
import Button from "../components/ui/Button";
import Price from "../components/ui/Price";
import { validerLivraison, validerPaiement } from "../utils/validation";
import {
  selectItems,
  selectSousTotal,
  selectLivraison,
  selectRemise,
  selectTotal,
  selectPromo,
} from "../features/cart/cartSelectors";
import { creerCommande } from "../features/orders/ordersSlice";
import { formatPrix } from "../utils/formatPrix";

const ETAPES = ["Livraison", "Paiement", "Vérification"];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const items = useSelector(selectItems);
  const sousTotal = useSelector(selectSousTotal);
  const livraisonPrix = useSelector(selectLivraison);
  const remise = useSelector(selectRemise);
  const total = useSelector(selectTotal);
  const promo = useSelector(selectPromo);
  const { creationStatut, erreur: erreurCommande } = useSelector(
    (state) => state.orders
  );

  const [etape, setEtape] = useState(0);
  const [erreurs, setErreurs] = useState({});

  const [livraison, setLivraison] = useState({
    nom: "",
    adresse: "",
    ville: "Tanger",
    codePostal: "",
    telephone: "",
  });

  const [paiement, setPaiement] = useState({
    mode: "livraison",
    numeroCarte: "",
    expiration: "",
    cvv: "",
  });

  function suivantLivraison(e) {
    e.preventDefault();
    const errs = validerLivraison(livraison);
    setErreurs(errs);
    if (Object.keys(errs).length === 0) setEtape(1);
  }

  function suivantPaiement(e) {
    e.preventDefault();
    const errs = validerPaiement(paiement);
    setErreurs(errs);
    if (Object.keys(errs).length === 0) setEtape(2);
  }

  async function confirmerCommande() {
    const action = await dispatch(
      creerCommande({ livraison, modePaiement: paiement.mode })
    );
    if (creerCommande.fulfilled.match(action)) {
      navigate(`/commande/confirmation/${action.payload.numero}`);
    }
  }

  if (items.length === 0 && creationStatut !== "succeeded") {
    return (
      <section className="empty-box">
        <h1>Votre panier est vide</h1>
        <p>Ajoutez des produits avant de passer commande.</p>
        <Button onClick={() => navigate("/produits")}>Retour au catalogue</Button>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <Stepper etapes={ETAPES} etapeCourante={etape} />

      <div className="checkout-layout">
        <div className="checkout-main">
          {etape === 0 && (
            <form onSubmit={suivantLivraison} className="checkout-form" noValidate>
              <h1>Adresse de livraison</h1>

              <label className="form-field">
                <span>Nom complet</span>
                <input
                  value={livraison.nom}
                  onChange={(e) => setLivraison({ ...livraison, nom: e.target.value })}
                />
                {erreurs.nom && <span className="field-error">{erreurs.nom}</span>}
              </label>

              <label className="form-field">
                <span>Adresse</span>
                <input
                  value={livraison.adresse}
                  onChange={(e) => setLivraison({ ...livraison, adresse: e.target.value })}
                />
                {erreurs.adresse && <span className="field-error">{erreurs.adresse}</span>}
              </label>

              <div className="form-row">
                <label className="form-field">
                  <span>Ville</span>
                  <select
                    value={livraison.ville}
                    onChange={(e) => setLivraison({ ...livraison, ville: e.target.value })}
                  >
                    <option>Tanger</option>
                    <option>Casablanca</option>
                    <option>Rabat</option>
                    <option>Marrakech</option>
                    <option>Fès</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>Code postal</span>
                  <input
                    value={livraison.codePostal}
                    onChange={(e) => setLivraison({ ...livraison, codePostal: e.target.value })}
                    placeholder="90000"
                  />
                  {erreurs.codePostal && <span className="field-error">{erreurs.codePostal}</span>}
                </label>
              </div>

              <label className="form-field">
                <span>Téléphone</span>
                <input
                  value={livraison.telephone}
                  onChange={(e) => setLivraison({ ...livraison, telephone: e.target.value })}
                  placeholder="06XXXXXXXX"
                />
                {erreurs.telephone && <span className="field-error">{erreurs.telephone}</span>}
              </label>

              <div className="checkout-actions">
                <Button variant="secondary" onClick={() => navigate("/panier")}>
                  Retour
                </Button>
                <Button type="submit">Continuer →</Button>
              </div>
            </form>
          )}

          {etape === 1 && (
            <form onSubmit={suivantPaiement} className="checkout-form" noValidate>
              <h1>Mode de paiement</h1>

              <label className="filter-row">
                <input
                  type="radio"
                  name="mode"
                  checked={paiement.mode === "livraison"}
                  onChange={() => setPaiement({ ...paiement, mode: "livraison" })}
                />
                <span>Paiement à la livraison</span>
              </label>

              <label className="filter-row">
                <input
                  type="radio"
                  name="mode"
                  checked={paiement.mode === "carte"}
                  onChange={() => setPaiement({ ...paiement, mode: "carte" })}
                />
                <span>Carte bancaire (simulée)</span>
              </label>

              {paiement.mode === "carte" && (
                <div className="checkout-card-fields">
                  <label className="form-field">
                    <span>Numéro de carte</span>
                    <input
                      value={paiement.numeroCarte}
                      onChange={(e) =>
                        setPaiement({ ...paiement, numeroCarte: e.target.value })
                      }
                      placeholder="4532 0151 1283 0366"
                    />
                    {erreurs.numeroCarte && (
                      <span className="field-error">{erreurs.numeroCarte}</span>
                    )}
                  </label>

                  <div className="form-row">
                    <label className="form-field">
                      <span>Expiration (MM/AA)</span>
                      <input
                        value={paiement.expiration}
                        onChange={(e) =>
                          setPaiement({ ...paiement, expiration: e.target.value })
                        }
                        placeholder="12/28"
                      />
                      {erreurs.expiration && (
                        <span className="field-error">{erreurs.expiration}</span>
                      )}
                    </label>

                    <label className="form-field">
                      <span>CVV</span>
                      <input
                        value={paiement.cvv}
                        onChange={(e) => setPaiement({ ...paiement, cvv: e.target.value })}
                        placeholder="123"
                      />
                      {erreurs.cvv && <span className="field-error">{erreurs.cvv}</span>}
                    </label>
                  </div>
                </div>
              )}

              <div className="checkout-actions">
                <Button variant="secondary" onClick={() => setEtape(0)}>
                  ← Retour
                </Button>
                <Button type="submit">Continuer →</Button>
              </div>
            </form>
          )}

          {etape === 2 && (
            <div className="checkout-form">
              <h1>Vérification de la commande</h1>
              <p>
                <strong>Livraison :</strong> {livraison.nom}, {livraison.adresse},{" "}
                {livraison.codePostal} {livraison.ville} ({livraison.telephone})
              </p>
              <p>
                <strong>Paiement :</strong>{" "}
                {paiement.mode === "livraison"
                  ? "Paiement à la livraison"
                  : "Carte bancaire (simulée — aucune donnée stockée)"}
              </p>

              {erreurCommande && <p className="field-error">{erreurCommande}</p>}

              <div className="checkout-actions">
                <Button
                  variant="secondary"
                  disabled={creationStatut === "loading"}
                  onClick={() => setEtape(1)}
                >
                  ← Retour
                </Button>
                <Button
                  loading={creationStatut === "loading"}
                  onClick={confirmerCommande}
                >
                  Confirmer la commande
                </Button>
              </div>
            </div>
          )}
        </div>

        <aside className="cart-summary">
          <h2>Votre commande</h2>
          {items.map((item) => (
            <div key={item.id} className="summary-row">
              <span>
                {item.titre} × {item.quantite}
              </span>
              <Price centimes={item.prix * item.quantite} />
            </div>
          ))}
          <div className="summary-row">
            <span>Livraison</span>
            <span>{livraisonPrix === 0 ? "Gratuite" : <Price centimes={livraisonPrix} />}</span>
          </div>
          {promo && remise > 0 && (
            <div className="summary-row">
              <span>Remise ({promo.code})</span>
              <span>−{formatPrix(remise)}</span>
            </div>
          )}
          <div className="summary-total">
            <span>Total</span>
            <Price centimes={total} />
          </div>
        </aside>
      </div>
    </section>
  );
}