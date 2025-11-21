'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollAnimation(options = {}) {
  const elementRef = useRef(null);
  const {
    delay = 0,
    duration = 1.2,
    y = 60,
    opacity = 0,
    scale = 0.95,
    stagger = 0.1,
    once = true
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check for reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(element, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    // Set initial state
    gsap.set(element, {
      opacity,
      y,
      scale
    });

    // Create scroll trigger animation
    const animation = gsap.to(element, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      delay,
      ease: 'power3.out'
    });

    ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      animation,
      once,
      toggleActions: 'play none none none'
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [delay, duration, y, opacity, scale, stagger, once]);

  return elementRef;
}

export function useScrollStaggerAnimation(options = {}) {
  const containerRef = useRef(null);
  const {
    selector = '.magnet-word, .magnet-item',
    delay = 0,
    duration = 0.8,
    y = 40,
    opacity = 0,
    stagger = 0.08
  } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(selector);
    if (items.length === 0) return;

    // Check for reduced motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    // Set initial state
    gsap.set(items, {
      opacity,
      y
    });

    // Create scroll trigger animation with stagger
    const animation = gsap.to(items, {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: 'power3.out'
    });

    ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      animation,
      once: true,
      toggleActions: 'play none none none'
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [selector, delay, duration, y, opacity, stagger]);

  return containerRef;
}

