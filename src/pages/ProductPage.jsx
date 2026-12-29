import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductGallery from "../features/products/ProductGallery";
import ProductCard from "../features/products/ProductCard";
import Price from "../components/ui/Price";
import RatingStars from "../components/ui/RatingStars";
import QuantitySelector from "../components/ui/QuantitySelector";
import Button from "../components/ui/Button";

const MOCK_PRODUCTS = [
  {
    id: 1,
    titre: "Sac en cuir tanné",
    categorie: "Maroquinerie",
    categoryId: 1,
    prix: 89000,
    stock: 6,
    note: 4.7,
    nbAvis: 23,
    description: "Sac besace en cuir de chèvre tanné végétal, cousu main.",
    images: [
      "https://picsum.photos/seed/sac1/600/600",
      "https://picsum.photos/seed/sac2/600/600",
    ],
  },
  {
    id: 2,
    titre: "Tajine décoratif en terre cuite",
    categorie: "Céramique",
    categoryId: 2,
    prix: 34900,
    stock: 12,
    note: 4.6,
    nbAvis: 38,
    description: "Tajine en terre cuite peint à la main par nos artisans.",
    images: [
      "https://picsum.photos/seed/tajine1/600/600",
      "https://picsum.photos/seed/tajine2/600/600",
    ],
  },
  {
    id: 3,
    titre: "Savon noir à l'argan",
    categorie: "Cosmétiques",
    categoryId: 4,
    prix: 4500,
    stock: 0,
    note: 4.2,
    nbAvis: 51,
    description: "Savon noir traditionnel enrichi à l'huile d'argan bio.",
    images: ["https://picsum.photos/seed/savon1/600/600"],
  },
  {
    id: 4,
    titre: "Assiette en céramique de Safi",
    categorie: "Céramique",
    categoryId: 2,
    prix: 18500,
    stock: 3,
    note: 4.8,
    nbAvis: 29,
    description: "Assiette décorative émaillée à la main.",
    images: ["https://picsum.photos/seed/safi1/600/600"],
  },
  {
    id: 5,
    titre: "Plat à tajine émaillé",
    categorie: "Céramique",
    categoryId: 2,
    prix: 27900,
    stock: 8,
    note: 4.4,
    nbAvis: 16,
    description: "Idéal pour le service quotidien.",
    images: ["https://picsum.photos/seed/plat1/600/600"],
  },
  {
    id: 6,
    titre: "Bol artisanal bleu",
    categorie: "Céramique",
    categoryId: 2,
    prix: 9500,
    stock: 7,
    note: 4.5,
    nbAvis: 11,
    description: "Bol façonné au tour.",
    images: ["https://picsum.photos/seed/bol1/600/600"],
  },
  {
    id: 7,
    titre: "Service à thé céramique",
    categorie: "Céramique",
    categoryId: 2,
    prix: 42000,
    stock: 5,
    note: 4.9,
    nbAvis: 22,
    description: "Ensemble complet pour le thé à la menthe.",
    images: ["https://picsum.photos/seed/the1/600/600"],
  },
];

export default function ProductPage() {
  const { id } = useParams();
  const produit = MOCK_PRODUCTS.find((p) => String(p.id) === String(id));

  const [quantite, setQuantite] = useState(1);
  const [favori, setFavori] = useState(false);

  const similaires = useMemo(() => {
    if (!produit) return [];
    return MOCK_PRODUCTS.filter(
      (p) => p.categoryId === produit.categoryId && p.id !== produit.id
    ).slice(0, 4);
  }, [produit]);

  if (!produit) {
    return (
      <section className="empty-box">
        <h1>Produit introuvable</h1>
        <p>Ce produit n&apos;existe pas ou a été retiré du catalogue.</p>
        <Link to="/produits">Retour au catalogue</Link>
      </section>
    );
  }

  const enRupture = produit.stock === 0;
  const stockFaible = produit.stock > 0 && produit.stock <= 5;

  return (
    <div className="product-page">
      <nav aria-label="Fil d'Ariane" className="breadcrumb">
        <Link to="/">Accueil</Link> /{" "}
        <Link to={`/produits?cat=${produit.categoryId}`}>{produit.categorie}</Link> /{" "}
        <span>{produit.titre}</span>
      </nav>

      <div className="product-detail">
        <ProductGallery images={produit.images} titre={produit.titre} />

        <div className="product-detail__info">
          <h1>{produit.titre}</h1>
          <RatingStars note={produit.note} nbAvis={produit.nbAvis} />
          <Price centimes={produit.prix} />

          <p className={enRupture ? "stock--out" : stockFaible ? "stock--low" : "stock--ok"}>
            {enRupture
              ? "Rupture de stock"
              : stockFaible
                ? `Plus que ${produit.stock} en stock !`
                : `En stock (${produit.stock} disponibles)`}
          </p>

          <div className="product-detail__actions">
            <QuantitySelector
              value={quantite}
              min={1}
              max={produit.stock}
              onChange={setQuantite}
            />
            <Button
              disabled={enRupture}
              onClick={() => console.log("Mock ajout:", produit.titre, "x", quantite)}
            >
              {enRupture ? "Rupture de stock" : "Ajouter au panier"}
            </Button>
            <Button
              variant="secondary"
              aria-pressed={favori}
              onClick={() => setFavori((f) => !f)}
            >
              {favori ? "♥" : "♡"}
            </Button>
          </div>

          <section>
            <h2>Description</h2>
            <p>{produit.description}</p>
          </section>
        </div>
      </div>

      {similaires.length > 0 && (
        <section className="product-similar">
          <h2>Produits similaires</h2>
          <div className="product-grid">
            {similaires.map((p) => (
              <ProductCard key={p.id} produit={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}