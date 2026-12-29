import { Link, NavLink } from "react-router-dom";
import Badge from "../ui/Badge";

export default function Header({ nbArticles = 3, onSearch, onOpenCart }) {
  function handleSubmit(e) {
    e.preventDefault();
    const valeur = new FormData(e.currentTarget).get("q")?.toString().trim() ?? "";
    if (onSearch) onSearch(valeur);
  }

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          ShopLite
        </Link>

        <form className="header__search" onSubmit={handleSubmit}>
          <input
            type="search"
            name="q"
            placeholder="Rechercher un produit..."
            aria-label="Rechercher un produit"
            className="header__search-input"
          />
        </form>

        <nav className="header__nav" aria-label="Navigation principale">
          <NavLink to="/produits" className="header__link">
            Catégories
          </NavLink>
          <NavLink to="/connexion" className="header__link">
            Connexion
          </NavLink>
          <button
            type="button"
            onClick={onOpenCart}
            className="header__cart-btn"
            aria-label={`Panier (${nbArticles} articles)`}
          >
            <span>Panier</span>
            {nbArticles > 0 && (
              <Badge color="danger">{nbArticles > 99 ? "99+" : nbArticles}</Badge>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}