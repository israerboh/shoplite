import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Price from "../components/ui/Price";
import OrderStatusBadge from "../features/orders/OrderStatusBadge";
import Button from "../components/ui/Button";

export default function OrderConfirmationPage() {
  const { numero } = useParams();
  const commande = useSelector((state) => state.orders.derniereCommande);

  const correspond = commande && String(commande.numero) === String(numero);

  return (
    <section className="empty-box">
      <h1>Commande confirmée</h1>
      <p>
        Numéro de référence : <strong>{numero}</strong>
      </p>

      {correspond && (
        <div className="confirmation-details">
          <p>
            Statut : <OrderStatusBadge statut={commande.statut} />
          </p>
          <p>
            Total payé : <Price centimes={commande.total} />
          </p>
        </div>
      )}

      <div className="checkout-actions">
        <Link to="/compte/commandes">
          <Button variant="secondary">Voir mes commandes</Button>
        </Link>
        <Link to="/produits">
          <Button>Continuer mes achats</Button>
        </Link>
      </div>
    </section>
  );
}