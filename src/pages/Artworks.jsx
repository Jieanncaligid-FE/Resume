import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/artworks.css';
import art1 from '../assets/3.jpg';
import art2 from '../assets/2.jpg';
import art3 from '../assets/1..jpg';
import art4 from '../assets/4.jpg';
import art5 from '../assets/5.jpg';
import art6 from '../assets/6.jpg';

const artworks = [
  { src: art1, alt: 'Artwork 1' },
  { src: art2, alt: 'Artwork 2' },
  { src: art3, alt: 'Artwork 3' },
  { src: art4, alt: 'Artwork 4' },
  { src: art5, alt: 'Artwork 5' },
  { src: art6, alt: 'Artwork 6' },
];

const Artworks = () => {
  const [activeImage, setActiveImage] = useState(null);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (activeImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeImage]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && activeImage) {
        setActiveImage(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [activeImage]);

  return (
    <div className="artwork-page">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>
      <header>
        <h1>Artworks Gallery</h1>
        <p>Explore a collection of traditional artworks</p>
      </header>
      <main>
        <div className="gallery">
          {artworks.map(({ src, alt }) => (
            <div 
              key={alt} 
              className="artwork-card"
              onClick={() => setActiveImage({ src, alt })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveImage({ src, alt });
                }
              }}
              aria-label={`View ${alt} in full size`}
            >
              <img src={src} alt={alt} />
            </div>
          ))}
        </div>
      </main>

      {activeImage && (
        <div 
          className="modal show" 
          role="dialog" 
          aria-modal="true" 
          aria-label="Full size artwork view"
          onClick={() => setActiveImage(null)}
        >
          <div 
            className="modal-content" 
            role="document" 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              type="button" 
              className="modal-close" 
              aria-label="Close full view" 
              onClick={() => setActiveImage(null)}
            >
              &times;
            </button>
            <img src={activeImage.src} alt={activeImage.alt} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Artworks;


