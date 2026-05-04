import { useCart } from '../cart/CartContext';
import { useFavorites } from '../favorites/FavoritesContext';

const ProductCard = ({ product, mode = 'catalog', isSelected, onToggleSelect }) => {
  const { addToCart, cartItems, updateQuantity, removeFromCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const liked = isFavorite(product.id);

  const cartItem = cartItems.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleQuantityChange = (newQty) => {
    const qty = parseInt(newQty, 10);
    if (qty <= 0) removeFromCart(product.id);
    else updateQuantity(product.id, qty);
  };

  return (
    <div className="product-card">
      {mode === 'cart' && (
        <input
          type="checkbox"
          className="product-card__checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(product.id)}
          aria-label="Select product"
        />
      )}
      <img src={product.image} alt={product.name} className="product-card__image" />
      <h3 className="product-card__name">{product.name}</h3>
      <div className="product-card__rating">
        <img src="/img/star.svg" alt="star" className="star-icon" />
        <span className="rating-value">{product.rating}</span>
      </div>
      <p className="product-card__price">${product.price.toFixed(2)}</p>
      <div className="product-card__actions">
        {mode === 'cart' ? (
          <>
            <div className="product-card__quantity">
              <button className="qty-btn" onClick={() => handleQuantityChange(quantity - 1)}>−</button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => handleQuantityChange(quantity + 1)}>+</button>
            </div>
          </>
        ) : (
          <button className="product-card__btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        )}
        <button
          className={`product-card__like ${liked ? 'liked' : ''}`}
          onClick={() => toggleFavorite(product)}
        >
          <img src="/img/heart.svg" alt="heart" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;