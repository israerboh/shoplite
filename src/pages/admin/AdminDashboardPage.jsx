import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProduits,
  createProduit,
  updateProduit,
  deleteProduit,
} from "../../features/products/productsSlice";
import {
  fetchCommandes,
  changerStatutCommande,
} from "../../features/orders/ordersSlice";
import { afficherToast } from "../../features/ui/uiSlice";
import OrderStatusBadge from "../../features/orders/OrderStatusBadge";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Price from "../../components/ui/Price";
import Button from "../../components/ui/Button";

const STATUTS = ["en_preparation", "expediee", "livree", "annulee"];

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const produits = useSelector((state) => state.products.items);
  const commandes = useSelector((state) => state.orders.items);

  const [onglet, setOnglet] = useState("produits");
  const [produitASupprimer, setProduitASupprimer] = useState(null);

  const [nouveau, setNouveau] = useState({
    titre: "",
    categoryId: "1",
    prix: "25000",
    stock: "10",
    description: "Article artisanal ShopLite.",
    images: ["https://picsum.photos/seed/admin-new/600/600"],
  });

  useEffect(() => {
    dispatch(fetchProduits({ page: 1 }));
    dispatch(fetchCommandes({ estAdmin: true }));
  }, [dispatch]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!nouveau.titre.trim()) return;

    const action = await dispatch(
      createProduit({
        titre: nouveau.titre.trim(),
        categoryId: Number(nouveau.categoryId),
        prix: Number(nouveau.prix),
        stock: Number(nouveau.stock),
        description: nouveau.description.trim(),
        images: nouveau.images,
      })
    );

    if (createProduit.fulfilled.match(action)) {
      setNouveau((prev) => ({ ...prev, titre: "" }));
      dispatch(afficherToast({ type: "succes", message: "Produit ajouté." }));
    }
  }

  async function handleStockDelta(produit, delta) {
    const prochainStock = Math.max(0, produit.stock + delta);
    await dispatch(updateProduit({ id: produit.id, patch: { stock: prochainStock } }));
    dispatch(
      afficherToast({
        type: "info",
        message: `Stock de « ${produit.titre} » : ${prochainStock}.`,
      })
    );
  }

  async function confirmerSuppression() {
    if (!produitASupprimer) return;
    await dispatch(deleteProduit(produitASupprimer.id));
    setProduitASupprimer(null);
    dispatch(afficherToast({ type: "succes", message: "Produit supprimé." }));
  }

  async function handleStatutChange(id, statut) {
    await dispatch(changerStatutCommande({ id, statut }));
    dispatch(afficherToast({ type: "succes", message: "Statut mis à jour." }));
  }

  return (
    <section className="admin-page">
      <h1>Administration ShopLite</h1>

      <div className="product-detail__actions">
        <Button
          variant={onglet === "produits" ? "primary" : "secondary"}
          onClick={() => setOnglet("produits")}
        >
          Produits ({produits.length})
        </Button>
        <Button
          variant={onglet === "commandes" ? "primary" : "secondary"}
          onClick={() => setOnglet("commandes")}
        >
          Commandes ({commandes.length})
        </Button>
      </div>

      {onglet === "produits" ? (
        <div className="admin-section">
          <form onSubmit={handleCreate} className="checkout-form">
            <h2>Ajouter un produit</h2>
            <div className="form-row">
              <label className="form-field">
                <span>Titre</span>
                <input
                  value={nouveau.titre}
                  onChange={(e) => setNouveau({ ...nouveau, titre: e.target.value })}
                  placeholder="Ex. Babouche en cuir"
                />
              </label>
              <label className="form-field">
                <span>Catégorie</span>
                <select
                  value={nouveau.categoryId}
                  onChange={(e) => setNouveau({ ...nouveau, categoryId: e.target.value })}
                >
                  <option value="1">Maroquinerie</option>
                  <option value="2">Céramique</option>
                  <option value="3">Textile</option>
                  <option value="4">Cosmétiques</option>
                </select>
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                <span>Prix (centimes MAD)</span>
                <input
                  type="number"
                  min="100"
                  value={nouveau.prix}
                  onChange={(e) => setNouveau({ ...nouveau, prix: e.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Stock initial</span>
                <input
                  type="number"
                  min="0"
                  value={nouveau.stock}
                  onChange={(e) => setNouveau({ ...nouveau, stock: e.target.value })}
                />
              </label>
            </div>
            <Button type="submit">Ajouter au catalogue</Button>
          </form>

          <div className="cart-list">
            {produits.map((p) => (
              <article key={p.id} className="cart-item">
                <div>
                  <strong>{p.titre}</strong>
                  <div className="drawer-meta">Stock : {p.stock}</div>
                </div>
                <Price centimes={p.prix} />
                <div className="product-detail__actions">
                  <Button size="sm" variant="secondary" onClick={() => handleStockDelta(p, -1)}>
                    −1
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => handleStockDelta(p, 1)}>
                    +1
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => setProduitASupprimer(p)}>
                    Supprimer
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="cart-list">
          {commandes.map((cmd) => (
            <article key={cmd.id} className="cart-item">
              <div>
                <strong>{cmd.numero}</strong>
                <div className="drawer-meta">{cmd.clientNom || "Client"}</div>
              </div>
              <OrderStatusBadge statut={cmd.statut} />
              <Price centimes={cmd.total} />
              <select
                aria-label={`Statut de ${cmd.numero}`}
                value={cmd.statut}
                onChange={(e) => handleStatutChange(cmd.id, e.target.value)}
              >
                {STATUTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        ouverte={Boolean(produitASupprimer)}
        message={
          produitASupprimer
            ? `Supprimer définitivement « ${produitASupprimer.titre} » ?`
            : "Confirmer ?"
        }
        onConfirmer={confirmerSuppression}
        onAnnuler={() => setProduitASupprimer(null)}
      />
    </section>
  );
}