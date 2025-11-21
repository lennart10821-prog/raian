'use client';

import { useEffect, useRef } from 'react';

const lerp = (a, b, n) => (1 - n) * a + n * b;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Split text into words
function splitTextIntoWords(element) {
  if (!element) return [];
  
  const text = element.textContent.trim();
  const words = text.split(/\s+/);
  const wordElements = [];
  
  element.innerHTML = '';
  
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'magnet-word';
    span.textContent = word;
    span.dataset.i = i;
    element.appendChild(span);
    wordElements.push(span);
    if (i < words.length - 1) {
      element.appendChild(document.createTextNode(' '));
    }
  });
  
  return wordElements;
}

export function useMagnet(options = {}) {
  const containerRef = useRef(null);
  const innerRef = useRef(null);
  const mediaRef = useRef(null);
  const textContainerRef = useRef(null);
  const wordsRef = useRef([]);
  const rafRef = useRef(null);
  const boundsRef = useRef(null);
  
  const maxTranslate = options.maxTranslate || 28;
  const maxRotate = options.maxRotate || 8;
  const maxScale = options.maxScale || 1.05;
  const lerpFactor = options.lerpFactor || 0.14;
  
  const targetRef = useRef({ tx: 0, ty: 0, rx: 0, ry: 0, s: 1 });
  const currentRef = useRef({ tx: 0, ty: 0, rx: 0, ry: 0, s: 1 });
  const isPointerInsideRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const inner = innerRef.current || container;
    const media = mediaRef.current;
    const textContainer = textContainerRef.current;
    
    // Split text into words if text container exists
    if (textContainer) {
      const line = textContainer.querySelector('.magnet-line');
      if (line) {
        wordsRef.current = splitTextIntoWords(textContainer);
      }
    }

    function updateBounds() {
      boundsRef.current = container.getBoundingClientRect();
    }

    function tick() {
      const target = targetRef.current;
      const current = currentRef.current;

      // Lerp toward target
      current.tx = lerp(current.tx, target.tx, lerpFactor);
      current.ty = lerp(current.ty, target.ty, lerpFactor);
      current.rx = lerp(current.rx, target.rx, lerpFactor);
      current.ry = lerp(current.ry, target.ry, lerpFactor);
      current.s = lerp(current.s, target.s, lerpFactor);

      // Build transform string
      const transform = `translate3d(${current.tx.toFixed(3)}px, ${current.ty.toFixed(3)}px, 0) 
                         rotateX(${current.rx.toFixed(3)}deg)
                         rotateY(${current.ry.toFixed(3)}deg)
                         scale(${current.s.toFixed(4)})`;

      inner.style.transform = transform;

      // Apply to media element with slight offset
      if (media) {
        const mediaTx = current.tx * 0.65;
        const mediaTy = current.ty * 0.85;
        const mediaRotateX = current.rx * 0.55;
        const mediaRotateY = current.ry * 0.55;
        media.style.transform = `translate3d(${mediaTx}px, ${mediaTy}px, 0) rotateX(${mediaRotateX}deg) rotateY(${mediaRotateY}deg) scale(${current.s})`;
      }
    }

    function startRAF() {
      if (rafRef.current) return;
      const loop = () => {
        tick();
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    }

    function onPointerEnter(e) {
      isPointerInsideRef.current = true;
      updateBounds();
      container.classList.remove('is-reset');
      targetRef.current.s = maxScale;
      startRAF();
    }

    function onPointerMove(e) {
      if (!boundsRef.current) updateBounds();
      const bounds = boundsRef.current;
      
      const cx = bounds.left + bounds.width / 2;
      const cy = bounds.top + bounds.height / 2;
      
      const nx = clamp((e.clientX - cx) / (bounds.width / 2), -1, 1);
      const ny = clamp((e.clientY - cy) / (bounds.height / 2), -1, 1);
      
      targetRef.current.tx = nx * maxTranslate * -1;
      targetRef.current.ty = ny * maxTranslate * -1;
      targetRef.current.ry = nx * maxRotate;
      targetRef.current.rx = ny * maxRotate * -1;
      targetRef.current.s = maxScale;

      // Apply staggered transforms to words
      wordsRef.current.forEach((w, i) => {
        const idx = Number(w.dataset.i || i);
        const wordTx = targetRef.current.tx * (0.32 + 0.1 * idx);
        const wordTy = targetRef.current.ty * (0.22 + 0.05 * idx);
        w.style.transform = `translate3d(${wordTx}px, ${wordTy}px, ${idx * 0.5}px) scale(${1 + idx * 0.002})`;
      });
    }

    function onPointerLeave() {
      isPointerInsideRef.current = false;
      targetRef.current = { tx: 0, ty: 0, rx: 0, ry: 0, s: 1 };
      
      wordsRef.current.forEach(w => {
        w.style.transform = '';
      });
      
      container.classList.add('is-reset');
    }

    // Check for reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      return; // Don't initialize if reduced motion is preferred
    }

    updateBounds();
    startRAF();

    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', updateBounds);

    return () => {
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', updateBounds);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [maxTranslate, maxRotate, maxScale, lerpFactor]);

  return {
    containerRef,
    innerRef,
    mediaRef,
    textContainerRef
  };
}

