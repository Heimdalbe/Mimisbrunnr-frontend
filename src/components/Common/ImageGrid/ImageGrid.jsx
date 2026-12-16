import { useState, useEffect } from 'react';
import LightBox from '../Lightbox/Lightbox';
import LoadingImage from '../LoadingImage/LoadingImage';
import './ImageGrid.css';

const ImageGrid = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <>
      <div className="album-image-grid">
        {images.map((image, index) => (
          <div className="album-image-tile" key={image.id ?? index}>
            <LoadingImage
              src={image.thumbnailUrl || image.url}
              fallbackSrc={image.url}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
            <button
              type="button"
              aria-label={image.description ? `Bekijk foto: ${image.description}` : `Bekijk foto ${index + 1}`}
              onClick={() => setActiveIndex(index)}
            />
          </div>
        ))}
      </div>
      {isOpen && <LightBox images={images} activeIndex={activeIndex} setActiveIndex={setActiveIndex} />}
    </>
  );
};

export default ImageGrid;
