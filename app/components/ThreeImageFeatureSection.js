'use client';

import FeatureImageCard from './FeatureImageCard';

export default function ThreeImageFeatureSection({ items, lang }) {
  return (
    <div className="three-image-grid">
      {items.map((item, index) => (
        <FeatureImageCard
          key={`feature-${lang}-${index}`}
          imageSrc={item.imageSrc}
          label={item.label}
          href={item.href}
          lang={lang}
        />
      ))}
    </div>
  );
}

