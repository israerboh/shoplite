import QuantitySelector from "../../components/ui/QuantitySelector";
import Price from "../../components/ui/Price";

export default function CartItem({ item, onChangeQty, onRequestRemove }) {
  function handleQty(nextQty) {
    if (nextQty < 1) {
      onRequestRemove?.(item);
      return;
    }
    onChangeQty?.(item.id, nextQty);
  }

  return (
    <article className="cart-item">
      <img
        src={item.image || `https://picsum.photos/seed/${item.id}/120/120`}
        alt={item.titre}
        className="cart-item__img"
      />

      <div className="cart-item__info">
        <h3>{item.titre}</h3>
        <p className="cart-item__unit">
          Prix unitaire : <Price centimes={item.prix} />
        </p>
      </div>

      <QuantitySelector
        value={item.quantite}
        min={0}
        max={item.stock}
        onChange={handleQty}
      />

      <Price centimes={item.prix * item.quantite} className="cart-item__subtotal" />

      <button
        type="button"
        className="cart-item__remove"
        onClick={() => onRequestRemove?.(item)}
        aria-label={`Supprimer ${item.titre}`}
      >
        ×
      </button>
    </article>
  );
}