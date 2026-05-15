import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

import Hero from './components/Hero';
import SocialProofBar from './components/SocialProofBar';
import Features from './components/Features';
import Stats from './components/Stats';
import BMICalculator from './components/BMICalculator';
import FitnessTracker from './components/FitnessTracker';
import Gallery from './components/Gallery';
import FacilityZones from './components/FacilityZones';
import Transformations from './components/Transformations';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile (pointer: coarse)
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    // Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Custom Cursor
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Direct update for dot
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    const renderLoop = () => {
      // Lerp for ring
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(renderLoop);
    };
    
    const rafId = requestAnimationFrame(renderLoop);

    // Initial page load animation
    const ctx = gsap.context(() => {
      gsap.to('body', { opacity: 1, duration: 0.1 });
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      ctx.revert();
    };
  }, []);

  return (
    <div className="relative w-full bg-background overflow-hidden selection:bg-primary/30">
      {!isMobile && (
        <>
          <div ref={cursorDotRef} className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[10000] mix-blend-exclusion" />
          <div ref={cursorRingRef} className="fixed top-0 left-0 w-8 h-8 border border-primary/30 rounded-full pointer-events-none z-[9999]" />
        </>
      )}

      <Hero />
      <SocialProofBar />
      <Gallery />
      <FacilityZones />
      <Features />
      <Stats />
      <BMICalculator />
      <FitnessTracker />
      <Transformations />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default App;
