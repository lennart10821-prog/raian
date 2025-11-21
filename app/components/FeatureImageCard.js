'use client';

import { MagnetImage } from './Magnet';

export default function FeatureImageCard({ imageSrc, label, href, lang }) {
  return (
    <a href={href} className="feature-image-card">
      <div className="feature-image-wrapper">
        <MagnetImage src={imageSrc} alt={label} imageClassName="feature-image" />
      </div>
      <div className="feature-image-label">
        <span>{label}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="feature-arrow"
        >
          <path
            d="M6 3L11 8L6 13"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </a>
  );
}

