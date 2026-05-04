import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './components/cart/CartContext';
import { FavoritesProvider } from './components/favorites/FavoritesContext';
import HomePage from './components/pages/HomePage';
import Page from './components/pages/Page';
import Shop from './components/pages/Shop';
import Blog from './components/pages/Blog';
import Contact from './components/pages/Contact';
import Offers from './components/pages/Offers';
import CartPage from './components/cart/CartPage';
import FavoritesPage from './components/favorites/FavoritesPage';
import CookieBanner from './components/Cookie/CookieBanner';
import Footer from './components/footer/Footer';
import './App.css';
import './scss/style.scss';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <CartProvider>
      <FavoritesProvider>
        <Router>
          <div className="App">
            <main className="main-content">
              <Routes>
                <Route
                  path="/"
                  element={<HomePage searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
                />
                <Route path="/page" element={<Page />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
              </Routes>
            </main>
            <Footer />
            <CookieBanner />
          </div>
        </Router>
      </FavoritesProvider>
    </CartProvider>
  );
}

export default App;