'use client';

import { useState } from 'react';
import styles from './page.module.css';

interface Props {
  images: string[];
}

export default function MarketplaceClient({ images }: Props) {
  const [activeImage, setActiveImage] = useState(0);

  // Default to placeholder if no images
  const displayImages = images.length > 0 ? images : ['/images/placeholder.jpg'];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        {displayImages[activeImage] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={displayImages[activeImage]} 
            alt="Product" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        )}
      </div>
      {displayImages.length > 1 && (
        <div className={styles.thumbnails}>
          {displayImages.map((img, i) => (
            <button
              key={i}
              className={`${styles.thumbnail} ${activeImage === i ? styles.active : ''}`}
              onClick={() => setActiveImage(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`Thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
