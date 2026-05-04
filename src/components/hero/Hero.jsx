import { useState, useEffect } from 'react';

const slides = [
  {
    label: 'SAVE 10 - 20% OFF',
    title: 'Best Destination For Your Pets',
  },
  {
    label: 'NEW ARRIVALS',
    title: 'Premium Quality Pet Supplies',
  },
  {
    label: 'FREE SHIPPING',
    title: 'On Orders Over $50 Today',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);

  const { label, title } = slides[currentSlide];

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__inner">
          <div className="hero__image">
            <img src="img/Img.png" alt="Dog" />
          </div>
          <div className="hero__content">
            <span className="hero__label">{label}</span>
            <h1 className="hero__title">{title}</h1>
            <button className="btn">SHOP NOW →</button>
            {/* Точки теперь идут после кнопки */}
            <div className="hero__dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`hero__dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Слайд ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;