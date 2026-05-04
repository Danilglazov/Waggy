import Header from '../header/Header';
import Hero from '../hero/Hero';
import Products from '../products/Products';
import Offer from '../offer/Offer';
import Gallery from '../gallery/Gallery';

const HomePage = ({ searchQuery, setSearchQuery }) => {
  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Hero />
      <Products searchQuery={searchQuery} />
      <Offer />
      <Gallery />
    </>
  );
};

export default HomePage;