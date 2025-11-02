import { useEffect } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  useEffect(() => {
    // Hero slide-in/fade on load
    gsap.fromTo('.hero-text', 
      { x: -100, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.2 }
    );
    gsap.fromTo('.hero-button', 
      { scale: 0.8, opacity: 0 }, 
      { scale: 1, opacity: 1, duration: 0.8, delay: 0.5 }
    );
  }, []);

  return (
    <section className="relative h-96 bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h1 className="hero-text text-5xl font-bold mb-4">Discover Urban Oasis</h1>
        <p className="hero-text text-xl mb-8">Fashion, Home, and More for Modern Living</p>
        <button className="hero-button bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
