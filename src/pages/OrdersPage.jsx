import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCommandes } from "../features/orders/ordersSlice";
import OrderStatusBadge from "../features/orders/OrderStatusBadge";
import Price from "../components/ui/Price";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { items, statut, erreur } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!user?.id) return;
    dispatch(fetchCommandes({ userId: user.id, estAdmin: user.role === "admin" }));
  }, [dispatch, user]);

  if (statut === "loading") {
    return <p>Chargement de vos commandes...</p>;
  }

  if (statut === "failed") {
    return <p className="field-error">{erreur}</p>;
  }

  return (
    <section>
      <h1>Mes commandes</h1>
      {items.length === 0 ? (
        <p>Aucune commande enregistrée pour le moment.</p>
      ) : (
        <div className="cart-list">
          {items.map((cmd) => (
            <article key={cmd.id} className="cart-item">
              <div>
                <strong>{cmd.numero}</strong>
                <div className="drawer-meta">
                  {new Date(cmd.creeLe).toLocaleDateString("fr-MA")}
                </div>
              </div>
              <OrderStatusBadge statut={cmd.statut} />
              <Price centimes={cmd.total} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}