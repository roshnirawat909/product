import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { mockProducts, categories } from '../Data/mockProducts';
import ProductCard from '../components/ProductCard';
import Filter from '../components/Filter';
import SkeletonLoader from '../components/SkeletonLoader';
import { gsap } from 'gsap';

const ProductList = () => {
  const { cat } = useParams();
  const [products, setProducts] = useState(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(cat || 'All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch with loading
    setTimeout(() => {
      const filtered = selectedCategory === 'All' 
        ? mockProducts 
        : mockProducts.filter(p => p.category === selectedCategory);
      setFilteredProducts(filtered);
      setLoading(false);
    }, 500);

    // Fade-in products after load
    gsap.fromTo('.product-grid', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }
    );
  }, [selectedCategory, cat]);

  const handleAddToCart = (product) => {
    // Simulate add to cart (update global cart if needed)
    console.log('Added to cart:', product.title);
  };

  if (loading) return <SkeletonLoader />;

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      <Filter 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
        setFilteredProducts={setFilteredProducts} 
        products={products} 
        loading={loading}
      />
      <div className="lg:w-3/4">
        <h1 className="text-3xl font-bold mb-6 capitalize">{selectedCategory || 'All Products'}</h1>
        <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-8">No products found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
