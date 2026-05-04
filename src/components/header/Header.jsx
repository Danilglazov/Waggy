import { NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../cart/CartContext';

const Header = ({ searchQuery = '', setSearchQuery }) => {
  const { getTotalItems } = useCart();
  const location = useLocation();
  const isCartPage = location.pathname === '/cart';

  return (
    <header className="header">
      <div className="info">
        <div className="container header__top">
          <NavLink to="/" className="header__logo">
            <img src="/img/logo.svg" alt="logo" />
          </NavLink>

          <div className="header__search">
  <div className="search-input-wrapper">
    <img src="/img/loupe.svg" alt="search" className="search-icon" />
    <input
      type="search"
      className="input-search"
      placeholder="Search for more than 10.000 products"
      value={searchQuery}
      onChange={(e) => setSearchQuery?.(e.target.value)}
    />
  </div>
</div>

          <div className="header__phone">
            <p>Phone</p>
            <p>+98034984089</p>
          </div>
          <div className="header__email">
            <p>Email</p>
            <p>waggy@gmail.com</p>
          </div>
        </div>
      </div>
      <div className="menu">
        <div className="container header__menu">
          <nav>
            <ul className="menu-link">
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/page">Page</NavLink></li>
              <li><NavLink to="/shop">Shop</NavLink></li>
              <li><NavLink to="/blog">Blog</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
              <li><NavLink to="/offers">Offers</NavLink></li>
            </ul>
          </nav>
          <div className="menu-icon">
            <img src="/img/account.svg" alt="account" />
            <NavLink to="/favorites">
              <img src="/img/heart.svg" alt="favorites" />
            </NavLink>
            {!isCartPage && (
              <NavLink to="/cart" className="cart-icon-wrapper">
                <img src="/img/cart.svg" alt="cart" />
                {getTotalItems() > 0 && (
                  <span className="cart-count">{getTotalItems()}</span>
                )}
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;