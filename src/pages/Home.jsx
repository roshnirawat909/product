import Hero from '../components/Hero';
import ProductCarousel from '../components/ProductCarousel';
import { mockProducts } from '../Data/mockProducts';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  useEffect(() => {
    // Featured categories on-scroll reveal (already handled globally in App, but refresh here if needed)
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <Hero />
      <ProductCarousel />
      <section className="py-16 bg-gray-100 reveal-on-scroll">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['Men\'s Wear', 'Women\'s Wear', 'Kids', 'Home & Living'].map((cat, idx) => (
              <div key={idx} className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl">
                  {cat.charAt(0)}
                </div>
                <h3 className="font-semibold">{cat}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
