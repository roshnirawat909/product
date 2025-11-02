import { useState, useRef } from 'react';
import { gsap } from 'gsap';

const Accordion = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  const toggle = () => {
    setIsOpen(!isOpen);
    // Slide expand/collapse
    gsap.to(contentRef.current, {
      height: isOpen ? 0 : 'auto',
      opacity: isOpen ? 0 : 1,
      duration: 0.3,
      ease: 'power2.inOut',
    });
  };

  return (
    <div className="border-b">
      <button 
        onClick={toggle}
        className="w-full text-left py-4 font-semibold flex justify-between items-center hover:text-primary"
      >
        {title}
        <span>{isOpen ? '−' : '+'}</span>
      </button>
      <div ref={contentRef} className={`overflow-hidden transition-all ${isOpen ? 'block' : 'hidden'}`}>
        <div className="py-4 text-gray-600">{children}</div>
      </div>
    </div>
  );
};

export default Accordion;
