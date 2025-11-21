'use client';

import { useEffect, useRef } from 'react';

export default function Image3D({ src, alt, className = '' }) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const isHoveredRef = useRef(false);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      if (!isHoveredRef.current) return;

      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate mouse position relative to center
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      // Normalize to -1 to 1 range and apply tilt strength (50% more subtle)
      const maxTilt = 7.5; // degrees (reduced from 15)
      targetX = (mouseY / (rect.height / 2)) * maxTilt;
      targetY = (mouseX / (rect.width / 2)) * -maxTilt;
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      targetX = 0;
      targetY = 0;
    };

    // Smooth animation loop
    const animate = () => {
      // Lerp towards target (smoother, more subtle)
      const lerpFactor = 0.08; // Slower, smoother interpolation
      currentX += (targetX - currentX) * lerpFactor;
      currentY += (targetY - currentY) * lerpFactor;

      // Apply transform (50% more subtle scale)
      if (image) {
        const scale = isHoveredRef.current ? 1.025 : 1; // Reduced from 1.05 to 1.025
        image.style.transform = `
          rotateX(${currentX}deg)
          rotateY(${currentY}deg)
          scale(${scale})
        `;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Start animation loop
    animate();

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`image-3d-container ${className}`}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="image-3d"
      />
    </div>
  );
}

