import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockProducts } from '../Data/mockProducts';
import { gsap } from 'gsap';
import Accordion from '../components/Accordion';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const addButtonRef = useRef(null);
  const imageRef = useRef(null);
  const cartIconRef = useRef(null); // Assume header has ref, but simulate position here

  // Simulate cart icon position (top-right fixed; in real app, use context or DOM query)
  const cartPosition = { x: window.innerWidth - 60, y: 80 };

  useEffect(() => {
    // Simulate API fetch for product
    setTimeout(() => {
      const foundProduct = mockProducts.find(p => p.id === parseInt(id));
      setProduct(foundProduct);
      setLoading(false);

      // Fade-in PDP content on load
      gsap.fromTo('.pdp-content',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }, 500);
  }, [id]);

  const handleImageSelect = (index) => {
    setSelectedImage(index);
    // Cross-fade image transition
    gsap.fromTo(imageRef.current,
      { opacity: 1 },
      { opacity: 0, duration: 0.2, onComplete: () => {
        setSelectedImage(index); // Update after fade out
        gsap.fromTo(imageRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
      }}
    );
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    setAddedToCart(true);

    // Button press-down animation
    gsap.to(addButtonRef.current, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });

    // Change button text to "Added!" with checkmark
    const button = addButtonRef.current;
    const originalText = button.innerHTML;
    button.innerHTML = 'Added! ✓';
    gsap.to(button, { backgroundColor: '#10B981', duration: 0.3 }); // Green success color

    // Fly animation: Clone image and animate to cart
    const imgClone = imageRef.current.cloneNode(true);
    imgClone.style.position = 'fixed';
    imgClone.style.width = '60px';
    imgClone.style.height = '60px';
    imgClone.style.zIndex = '1000';
    imgClone.style.borderRadius = '8px';
    imgClone.style.pointerEvents = 'none';
    imgClone.style.left = `${e.clientX - 30}px`; // Start from click position
    imgClone.style.top = `${e.clientY - 30}px`;
    document.body.appendChild(imgClone);

    gsap.to(imgClone, {
      left: cartPosition.x,
      top: cartPosition.y,
      scale: 0.5,
      opacity: 0,
      rotation: 360,
      duration: 0.8,
      ease: 'power2.in',
      onComplete: () => {
        document.body.removeChild(imgClone);
      }
    });

    // Reset button after 2 seconds
    setTimeout(() => {
      setAddedToCart(false);
      button.innerHTML = originalText;
      gsap.to(button, { backgroundColor: '#3B82F6', duration: 0.3 }); // Back to primary
    }, 2000);

    // Simulate global cart update (e.g., via context or event)
    console.log('Added to cart:', product.title);
    // In real app: dispatch to cart context or emit event to header
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-gray-500">Product not found.</div>
        <Link to="/" className="text-primary hover:underline">← Back to Home</Link>
      </div>
    );
  }

  // Simulate multiple images (use same image for demo; in real app, use product.images array)
  const images = [product.image, product.image, product.image]; // Placeholder for 3 images

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to={`/category/${encodeURIComponent(product.category)}`} className="text-primary hover:underline mb-4 inline-block">
        ← Back to {product.category}
      </Link>
      <div className="pdp-content grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <img
            ref={imageRef}
            src={images[selectedImage]}
            alt={product.title}
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="flex space-x-2">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.title} ${idx + 1}`}
                className={`w-20 h-20 object-cover rounded cursor-pointer border-2 ${
                  selectedImage === idx ? 'border-primary' : 'border-gray-300'
                }`}
                onClick={() => handleImageSelect(idx)}
              />
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            <span className="text-secondary font-semibold">{product.rating?.toFixed(1)} ★</span>
          </div>
          <p className="text-gray-600">{product.description}</p>

          {/* Add to Cart Button */}
          <button
            ref={addButtonRef}
            onClick={handleAddToCart}
            className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors duration-300"
          >
            {addedToCart ? 'Added! ✓' : 'Add to Cart'}
          </button>

          {/* Category and Related */}
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500">Category: {product.category}</p>
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Related Products</h3>
              <div className="flex space-x-2 overflow-x-auto">
                {mockProducts
                  .filter(p => p.category === product.category && p.id !== product.id)
                  .slice(0, 3)
                  .map(rel => (
                    <Link key={rel.id} to={`/product/${rel.id}`} className="text-primary hover:underline text-sm">
                      {rel.title}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Sections */}
      <div className="mt-12 max-w-2xl mx-auto">
        <Accordion title="Product Details">
          <ul className="list-disc pl-5 space-y-1">
            <li>Material: 100% Cotton</li>
            <li>Size: Available in S, M, L, XL</li>
            <li>Care: Machine washable</li>
            <li>Color: Multiple options</li>
          </ul>
        </Accordion>
        <Accordion title="Shipping Information">
          <p>Free shipping on orders over $50. Delivery within 3-5 business days. Returns accepted within 30 days.</p>
        </Accordion>
      </div>
    </div>
  );
};

export default ProductDetail;
