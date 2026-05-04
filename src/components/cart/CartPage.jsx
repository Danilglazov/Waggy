import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from './CartContext';
import Header from '../header/Header';
import ProductCard from '../products/ProductCard';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart, getTotalPrice, getTotalItems } = useCart();
  const [selectedIds, setSelectedIds] = useState([]);

  const handleToggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    selectedIds.forEach(id => removeFromCart(id));
    setSelectedIds([]);
  };

  const handleClearCart = () => {
    clearCart();
    setSelectedIds([]);
  };

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <>
      <Header />
      <div className="cart-page container">
        <div className="cart-top-bar">
          <h1>Cart</h1>
          {cartItems.length > 0 && (
            <div className="cart-top-actions">
              <button
                onClick={handleDeleteSelected}
                disabled={selectedIds.length === 0}
                style={{ opacity: selectedIds.length === 0 ? 0.5 : 1, cursor: selectedIds.length === 0 ? 'not-allowed' : 'pointer' }}
              >
                DELETE SELECTED ONES
              </button>
              <button onClick={handleClearCart}>DELETE ALL PRODUCTS</button>
            </div>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-decoration">
              <img src="/img/decor.svg" alt="" className="decor-paw" />
              <img src="/img/cart.svg" alt="cart" className="decor-cart" />
              <img src="/img/decor.svg" alt="" className="decor-paw" />
            </div>
            <h1>The Shopping Cart Is Empty For Now</h1>
            <p>Check Out The Main Page — We've Collected Some Products That You Might Like</p>
            <NavLink to="/" className="shop-btn">SHOPPING</NavLink>
          </div>
        ) : (
          <>
            <div className="products__catalog">
              {cartItems.map(item => (
                <ProductCard
                  key={item.id}
                  product={item}
                  mode="cart"
                  isSelected={selectedIds.includes(item.id)}
                  onToggleSelect={handleToggleSelect}
                />
              ))}
            </div>
            <div className="cart-footer">
  <div className="cart-summary">
    Total: {totalItems} products ${totalPrice.toFixed(2)}
  </div>
  <button className="checkout-btn" onClick={() => {}}>PLACE AN ORDER</button>
</div>
          </>
        )}
      </div>
    </>
  );
};

export default CartPage;