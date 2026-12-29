import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          ShopLite — Coopérative d&apos;artisans (maroquinerie, céramique, textile, cosmétiques).
        </p>
        <div className="footer__links">
          <Link to="/produits">Catalogue</Link>
          <Link to="/panier">Panier</Link>
          <Link to="/compte">Mon compte</Link>
        </div>
      </div>
    </footer>
  );
}