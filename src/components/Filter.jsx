import { useState } from 'react';
import { gsap } from 'gsap';
import { categories } from '../Data/mockProducts';

const Filter = ({ selectedCategory, setSelectedCategory, setFilteredProducts, products, loading }) => {
  const [priceRange, setPriceRange] = useState(100);

  // Modified applyFilter: Accepts optional params to use immediate values (fixes async state issue)
  // If no params, uses current state (for price slider)
  const applyFilter = (newCategory = selectedCategory, newPrice = priceRange) => {
    // Fade out old products
    gsap.to('.product-grid', { opacity: 0, duration: 0.3 });
    setTimeout(() => {
      const filtered = products.filter(p => 
        (newCategory === 'All' || p.category === newCategory) &&
        p.price <= newPrice
      );
      setFilteredProducts(filtered);
      // Fade in new products
      gsap.to('.product-grid', { opacity: 1, duration: 0.3 });
    }, 300);
  };

  // Single combined handler for select: Update state + apply filter with NEW value
  const handleCategoryChange = (e) => {
    const newCategory = e.target.value; // Capture immediately (avoids async issue)
    
    // Step 1: Update state (async, but we proceed anyway)
    setSelectedCategory(newCategory);
    
    // Step 2: Apply filter using the NEW category value
    applyFilter(newCategory, priceRange);
  };

  // Handler for price range: Update state on change
  const handlePriceChange = (e) => {
    setPriceRange(parseInt(e.target.value)); // Use parseInt for numeric value
  };

  // Apply filter on price slider release (uses current state)
  const handlePriceFilter = () => {
    applyFilter(selectedCategory, priceRange);
  };

  return (
    <aside className="md:w-1/4 pr-8">
      <h3 className="text-xl font-bold mb-4">Filters</h3>
      <div className="space-y-4">
        {/* ONLY ONE onChange: The combined handler */}
        <select 
          value={selectedCategory} 
          onChange={handleCategoryChange}  // <-- Single handler: State update + filter
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <div>
          <label className="block mb-2">Max Price: ${priceRange}</label>
          <input 
            type="range" 
            min="0" 
            max="200" 
            value={priceRange} 
            onChange={handlePriceChange}  // Update state on drag (live preview)
            onMouseUp={handlePriceFilter}  // Apply filter on mouse release
            onTouchEnd={handlePriceFilter} // Apply filter on touch release (mobile)
            className="w-full"
          />
        </div>
        
        {loading && <div className="text-sm text-gray-500">Applying filters...</div>}
      </div>
    </aside>
  );
};

export default Filter;
