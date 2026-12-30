'use client';

import { useRef, useState } from 'react';
import { formatPrice } from '@/lib/helpers';
import { MenuItem } from '@/lib/types';

interface MenuCardProps {
  item: MenuItem;
  onCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

// Menu item card with hover video preview (corresponding to temp/js/menu-render.js + hover-video.js)
export default function MenuCard({ item, onCustomize, onQuickAdd }: MenuCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video) return;

    setIsPlaying(true);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    video.currentTime = 0;
    setIsPlaying(false);
  };

  return (
    <div
      className={`food-card${isPlaying ? ' is-playing' : ''}`}
      data-category={item.category}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="food-media">
        <img src={item.image} alt={item.name} />
        {item.video && (
          <video
            ref={videoRef}
            className="food-video"
            src={item.video}
            muted
            loop
            playsInline
            preload="none"
            poster={item.image}
          />
        )}
      </div>
      <div className="food-info">
        <span className="food-cat">{item.category}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-footer">
          <span className="price">{formatPrice(item.price)}</span>
          <div className="card-actions">
            <button
              className="customize-btn"
              type="button"
              onClick={() => onCustomize(item)}
            >
              Customize
            </button>
            <button
              className="add-btn"
              type="button"
              onClick={() => onQuickAdd(item)}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
