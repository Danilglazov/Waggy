import { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import productsData from '../../data/products';

const Products = ({ searchQuery }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return productsData.filter(product => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="products">
      <div className="container">
        <div className="products__top">
          <h1 className="zag">Products</h1>

          <div className="filter">
            <ul className="spisok">
              {['all', 'cat', 'dog', 'bird'].map(cat => (
                <li key={cat}>
                  <button
                    className={activeCategory === cat ? 'active-cat' : ''}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button className="shop-all-btn">Shop All</button>
        </div>

        <div className="products__catalog">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-products">No products found</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;