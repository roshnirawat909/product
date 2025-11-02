import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../components/Header';
import Home from'../pages/Home';
import ProductList from '../pages/ProductList';
import ProductDetail from '../pages/ProductDetail';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    // Global page transition: Cross-fade
    gsap.fromTo('main', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
    );
  }, [location]);

  // Global on-scroll reveals
  useEffect(() => {
    ScrollTrigger.refresh();
    gsap.utils.toArray('.reveal-on-scroll').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="transition-opacity duration-300">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:cat" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default AppContent;
