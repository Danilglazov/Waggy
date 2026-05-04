import { NavLink } from 'react-router-dom';
import { useFavorites } from './FavoritesContext';
import Header from '../header/Header';
import ProductCard from '../products/ProductCard';

const FavoritesPage = () => {
  const { favorites, removeAllFavorites } = useFavorites();

  return (
    <>
      <Header />
      <div className="favorites-page container">
        <div className="favorites-top-bar">
          <h1>Favorites</h1>
          {favorites.length > 0 && (
            <button onClick={removeAllFavorites} className="remove-all-btn">
              REMOVE ALL
            </button>
          )}
        </div>

        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <p>No favourite items yet. Explore our products and add them to your wishlist!</p>
            <NavLink to="/" className="shop-btn">Continue Shopping</NavLink>
          </div>
        ) : (
          <div className="products__catalog">
            {favorites.map(product => (
              <ProductCard key={product.id} product={product} mode="catalog" />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default FavoritesPage;