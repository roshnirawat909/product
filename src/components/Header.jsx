import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';

const Header = () => {
  const [cartCount, setCartCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    // Cart icon shake/bounce
    gsap.to('.cart-icon', { rotation: 360, duration: 0.5, ease: 'back.out(1.7)' });
    // Count pop/scale
    gsap.fromTo('.cart-count', { scale: 0 }, { scale: 1, duration: 0.3, yoyo: true, repeat: 1 });
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
    // Slide-down/fade-in with stagger
    if (!showDropdown) {
      gsap.fromTo('.dropdown', 
        { y: -10, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.1 }
      );
    }
  };

  // Button hover/click global (applied via class)
  const buttonHover = (e) => {
    gsap.to(e.target, { y: -2, boxShadow: '0 10px 25px rgba(0,0,0,0.1)', duration: 0.2 });
  };
  const buttonLeave = (e) => {
    gsap.to(e.target, { y: 0, boxShadow: '0 4px 6px rgba(0,0,0,0.05)', duration: 0.2 });
  };
  const buttonClick = (e) => {
    gsap.to(e.target, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }); // Press-down
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">Urban Oasis</Link>
        
        {/* Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/category/Men%27s Wear" className="hover:text-primary transition-colors">Men's Wear</Link>
          <Link to="/category/Women%27s Wear" className="hover:text-primary transition-colors">Women's Wear</Link>
          <div className="relative" onMouseEnter={toggleDropdown} onMouseLeave={() => setShowDropdown(false)}>
            <span className="hover:text-primary cursor-pointer transition-colors">Kids</span>
            {showDropdown && (
              <div className="dropdown absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg p-4 min-w-48">
                <Link to="/category/Kids" className="block py-2 hover:text-primary">Toys & Games</Link>
                <Link to="/category/Kids" className="block py-2 hover:text-primary">Clothing</Link>
              </div>
            )}
          </div>
          <div className="relative" onMouseEnter={toggleDropdown} onMouseLeave={() => setShowDropdown(false)}>
            <span className="hover:text-primary cursor-pointer transition-colors">Home & Living</span>
            {showDropdown && (
              <div className="dropdown absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg p-4 min-w-48">
                <Link to="/category/Home & Living" className="block py-2 hover:text-primary">Furniture</Link>
                <Link to="/category/Home & Living" className="block py-2 hover:text-primary">Decor</Link>
              </div>
            )}
          </div>
        </nav>

        {/* Search and Icons */}
        <div className="flex items-center space-x-4">
          <input type="text" placeholder="Search..." className="px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary" />
          <div className="relative">
            <button className="cart-icon p-2 hover:text-primary transition-colors" onClick={handleAddToCart}>
              🛒
              {cartCount > 0 && (
                <span className="cart-count absolute -top-2 -right-2 bg-secondary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          <button className="p-2 hover:text-primary" onMouseEnter={buttonHover} onMouseLeave={buttonLeave} onClick={buttonClick}>👤</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
