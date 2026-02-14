import { useState } from 'react';
import photo1 from '../assets/photo1.jpg';
import photo2 from '../assets/photo2.jpg';
import photo3 from '../assets/photo3.jpg';
import photo4 from '../assets/photo4.jpg';
import photo5 from '../assets/photo5.jpg';
import photo6 from '../assets/photo6.jpg';
import photo7 from '../assets/photo7.jpg';
import photo8 from '../assets/photo8.jpg';
import photo9 from '../assets/photo9.jpg';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const photos = [
    {
      id: 1,
      src: photo1,
      caption: 'Our first adventure together 🌟',
      alt: 'Memory 1'
    },
    {
      id: 2,
      src: photo2,
      caption: 'That day we laughed until we cried 😂',
      alt: 'Memory 2'
    },
    {
      id: 3,
      src: photo3,
      caption: 'Making memories that last forever 💕',
      alt: 'Memory 3'
    },
    {
      id: 4,
      src: photo4,
      caption: 'Best friends forever 🤗',
      alt: 'Memory 4'
    },
    {
      id: 5,
      src: photo5,
      caption: 'Our crazy moments together 🎉',
      alt: 'Memory 5'
    },
    {
      id: 6,
      src: photo6,
      caption: 'You always know how to make me smile 😊',
      alt: 'Memory 6'
    },
    {
      id: 7,
      src: photo7,
      caption: 'Through thick and thin 💪',
      alt: 'Memory 7'
    },
    {
      id: 8,
      src: photo8,
      caption: 'My partner in crime 🎭',
      alt: 'Memory 8'
    },
    {
      id: 9,
      src: photo9,
      caption: 'Another beautiful moment together 💖',
      alt: 'Memory 9'
    }
  ];

  const openModal = (photo) => {
    setSelectedImage(photo);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="gallery-section">
      <h2 className="section-title">Our Beautiful Memories 📸</h2>
      <p className="section-subtitle">Every moment with you is a treasure</p>
      
      <div className="gallery-grid">
        {photos.map((photo) => (
          <div 
            key={photo.id} 
            className="gallery-item"
            onClick={() => openModal(photo)}
          >
            <img 
              src={photo.src} 
              alt={photo.alt}
              loading="lazy"
            />
            <div className="gallery-overlay">
              <p>{photo.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image-container">
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <p className="modal-caption">{selectedImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
