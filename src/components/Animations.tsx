"use client";

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Animations = () => {
  useEffect(() => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = (this as HTMLAnchorElement).getAttribute('href');
            if (targetId) {
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: (targetElement as HTMLElement).offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Animate hero section elements
    gsap.from('.hero-bg', {
        duration: 1,
        opacity: 0,
        y: 50,
        stagger: 0.2,
        ease: 'power2.out'
    });
    
    // Animate about section
    gsap.from('#about h2, #about p', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 80%'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2
    });
    
    gsap.from('#about .card-gradient', {
        scrollTrigger: {
            trigger: '#about',
            start: 'top 70%'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.1
    });
    
    // Animate skills section
    gsap.utils.toArray('.tech-icon').forEach((icon, i) => {
        gsap.from(icon as HTMLElement, {
            scrollTrigger: {
                trigger: icon as HTMLElement,
                start: 'top 90%',
                toggleActions: 'play none none none',
                once: false
            },
            opacity: 0,
            y: 50,
            duration: 0.5,
            delay: i * 0.07
        });
    });
    
    // Animate projects section
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card as HTMLElement, {
            scrollTrigger: {
                trigger: card as HTMLElement,
                start: 'top 90%',
                toggleActions: 'play none none none',
                once: false
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: i * 0.2
        });
    });
    
    // Animate contact section
    gsap.from('#contact form, #contact .space-y-6', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2
    });

  }, []);

  return null;
};

export default Animations;