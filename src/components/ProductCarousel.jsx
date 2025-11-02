import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { mockProducts } from '../Data/mockProducts';

const ProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleProducts = mockProducts.slice(0, 5); // Trending products

  useEffect(() => {
    // Smooth slide transition
    gsap.to('.carousel-item', {
      xPercent: -(currentIndex * 100 / visibleProducts.length) * 20, // Adjust for visible count
      duration: 0.5,
      ease: 'power2.inOut',
    });

    // Arrow fade-in on hover (simplified; add hover listener if needed)
  }, [currentIndex]);

  const nextSlide = () => setCurrentIndex(prev => (prev + 1) % visibleProducts.length);
  const prevSlide = () => setCurrentIndex(prev => (prev - 1 + visibleProducts.length) % visibleProducts.length);

  return (
    <section className="py-16 bg-white reveal-on-scroll">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Trending Products</h2>
        <div className="relative">
          <div className="carousel flex overflow-hidden">
            {visibleProducts.map((product, idx) => (
              <div key={product.id} className="carousel-item flex-shrink-0 w-1/5 px-2">
                <div className="bg-gray-100 p-4 rounded-lg text-center">
                  <img src={product.image} alt={product.title} className="w-full h-48 object-cover mb-2" />
                  <h3 className="font-semibold">{product.title}</h3>
                  <p>${product.price}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={prevSlide} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full opacity-75 hover:opacity-100">
            ←
          </button>
          <button onClick={nextSlide} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full opacity-75 hover:opacity-100">
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
