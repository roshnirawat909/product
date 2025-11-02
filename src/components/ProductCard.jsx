
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useRef } from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const actionsRef = useRef(null);

  const handleHover = () => {
    // Card scale up
    gsap.to(cardRef.current, { scale: 1.03, duration: 0.3, ease: 'power2.out' });
    // Image slow zoom-in
    gsap.to(imageRef.current, { scale: 1.1, duration: 0.5, ease: 'power2.out' });
    // Quick actions slide up/fade in
    gsap.fromTo(actionsRef.current, 
      { y: 20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
    );
  };

  const handleLeave = () => {
    // Reset card scale
    gsap.to(cardRef.current, { scale: 1, duration: 0.3, ease: 'power2.out' });
    // Reset image zoom
    gsap.to(imageRef.current, { scale: 1, duration: 0.3, ease: 'power2.out' });
    // Hide quick actions
    gsap.to(actionsRef.current, { y: 20, opacity: 0, duration: 0.3, ease: 'power2.out' });
  };

  return (
    <div 
      ref={cardRef}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer reveal-on-scroll"
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <Link to={`/product/${product.id}`}>
        <img 
          ref={imageRef}
          src={product.image} 
          alt={product.title} 
          className="w-full h-48 object-cover card-image"
        />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{product.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-primary">${product.price}</span>
          <span className="text-sm bg-secondary text-white px-2 py-1 rounded-full">
            {product.rating?.toFixed(1)} ★
          </span>
        </div>
        <div className="quick-actions opacity-0">
          <Link to={`/product/${product.id}`} className="block text-sm text-primary mb-2 hover:underline">Quick View</Link>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-primary text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
