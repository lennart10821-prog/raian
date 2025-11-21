'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Split text into words for stagger animation
function splitTextIntoWords(element) {
  if (!element) return;
  
  const text = element.textContent.trim();
  const words = text.split(/\s+/);
  
  element.innerHTML = '';
  
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'magnet-word';
    span.textContent = word;
    element.appendChild(span);
    if (i < words.length - 1) {
      element.appendChild(document.createTextNode(' '));
    }
  });
}

export function MagnetText({ children, className = '', as: Component = 'div', ...props }) {
  const containerRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const textContainer = textContainerRef.current;
    if (!container || !textContainer) return;

    // Split text into words
    splitTextIntoWords(textContainer);
    const words = textContainer.querySelectorAll('.magnet-word');
    if (words.length === 0) return;

    // Check for reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    // Set initial state for words
    gsap.set(words, {
      opacity: 0,
      y: 40
    });

    // Animate words with stagger
    const animation = gsap.to(words, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out'
    });

    // Check if element is already in view (with small delay to ensure DOM is ready)
    setTimeout(() => {
      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight || document.documentElement.clientHeight;
      const isInView = rect.top < viewH * 0.85;

      if (isInView) {
        // If already in view, play animation immediately
        animation.play();
      } else {
        // Otherwise, wait for scroll trigger
        ScrollTrigger.create({
          trigger: container,
          start: 'top 85%',
          animation,
          once: true,
          toggleActions: 'play none none none'
        });
      }
    }, 100);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [children]);

  return (
    <Component
      ref={containerRef}
      className={`scroll-animate ${className}`}
      {...props}
    >
      <div ref={textContainerRef} className="magnet-text">
        <span className="magnet-line">{children}</span>
      </div>
    </Component>
  );
}

export function MagnetImage({ src, alt, className = '', imageClassName = '', ...props }) {
  const containerRef = useScrollAnimation({
    y: 60,
    opacity: 0,
    scale: 0.92,
    duration: 1.4,
    delay: 0.2
  });

  return (
    <div
      ref={containerRef}
      className={`scroll-animate scroll-animate-image ${className}`}
      {...props}
    >
      <img
        src={src}
        alt={alt}
        className={`magnet-media ${imageClassName}`}
      />
    </div>
  );
}

