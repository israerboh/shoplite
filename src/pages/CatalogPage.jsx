import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProduits, PAR_PAGE } from "../features/products/productsSlice";
import ProductGrid from "../features/products/ProductGrid";
import Button from "../components/ui/Button";

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items, total, statut, erreur } = useSelector((state) => state.products);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const tri = params.get("tri") ?? "";
  const page = Number(params.get("page") ?? 1);

  useEffect(() => {
    const promesse = dispatch(fetchProduits({ q, cat, tri, page }));
    return () => promesse.abort();
  }, [dispatch, q, cat, tri, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAR_PAGE));

  if (statut === "failed") {
    return (
      <div className="empty-box">
        <p>Erreur de chargement : {erreur}</p>
        <Button onClick={() => dispatch(fetchProduits({ q, cat, tri, page }))}>
          Réessayer
        </Button>
      </div>
    );
  }

  return (
    <div className="catalog-main">
      <div className="catalog-toolbar">
        <strong>{total} produits</strong>
        <select
          aria-label="Trier les produits"
          value={tri}
          onChange={(e) => {
            const next = new URLSearchParams(params);
            if (e.target.value) next.set("tri", e.target.value);
            else next.delete("tri");
            next.set("page", "1");
            setParams(next);
          }}
        >
          <option value="">Trier : Par défaut</option>
          <option value="prix_asc">Prix croissant</option>
          <option value="prix_desc">Prix décroissant</option>
          <option value="note_desc">Meilleures notes</option>
        </select>
      </div>

      <ProductGrid produits={items} chargement={statut === "loading"} />

      {totalPages > 1 && (
        <div className="pagination-row">
          <Button
            variant="secondary"
            disabled={page <= 1}
            onClick={() => {
              const next = new URLSearchParams(params);
              next.set("page", String(page - 1));
              setParams(next);
            }}
          >
            Précédent
          </Button>
          <span>
            Page {page} / {totalPages}
          </span>
          <Button
            variant="secondary"
            disabled={page >= totalPages}
            onClick={() => {
              const next = new URLSearchParams(params);
              next.set("page", String(page + 1));
              setParams(next);
            }}
          >
            Suivant
          </Button>
        </div>
      )}
    </div>
  );
}