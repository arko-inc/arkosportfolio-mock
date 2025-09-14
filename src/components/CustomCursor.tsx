"use client";

import { useEffect } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  useEffect(() => {
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursorFollower) return;

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorFollower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out'
      });
    };

    document.addEventListener('mousemove', moveCursor);

    const interactiveElements = document.querySelectorAll('a, button, .tech-icon, .project-card, input, textarea');
    
    const onMouseEnter = () => {
      gsap.to(cursorFollower, {
        scale: 2,
        backgroundColor: '#ec4899',
        duration: 0.3
      });
    };

    const onMouseLeave = () => {
      gsap.to(cursorFollower, {
        scale: 1,
        backgroundColor: '#8b5cf6',
        duration: 0.3
      });
    };

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return <div className="cursor-follower"></div>;
};

export default CustomCursor;