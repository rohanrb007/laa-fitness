import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const sublineRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      const tl = gsap.timeline();
      tl.from([headlineRef.current, sublineRef.current, descRef.current, ctaRef.current], {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.5
      });

      // Navbar scroll effect
      gsap.to(navRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=100",
          scrub: true,
        },
        backgroundColor: "rgba(8, 8, 16, 0.7)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCTAClick = () => {
    window.open('https://wa.me/919270068202', '_blank');
  };

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] flex flex-col justify-between overflow-hidden">
      {/* Background Image with Fallback */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("/images/hero-bg.png")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Floating Navbar */}
      <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            <img src="/images/logo.jpg" alt="LAA Fitness Logo" className="h-12 w-auto rounded-md" />
            <div className="text-xl font-display font-bold tracking-tight text-textLight">
              LAA <span className="text-primary">FITNESS</span>
            </div>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-textLight/80">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#stats" className="hover:text-primary transition-colors">Facility</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Results</a>
          </div>
          <button onClick={handleCTAClick} className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-primary hover:text-white transition-all">
            Join Now
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20 flex flex-col justify-end h-full">
        <div className="max-w-4xl">
          <h2 ref={headlineRef} className="text-primary font-bold tracking-widest uppercase text-sm mb-4">
            Elite Performance Facility
          </h2>
          <h1 ref={sublineRef} className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-bold text-textLight mb-6 uppercase">
            Build Strength.<br/>
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Defy Limits.</span>
          </h1>
          <p ref={descRef} className="text-textLight/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-body">
            LAA Fitness helps people build strength, confidence, and discipline with modern training and expert coaching.
          </p>
          <button 
            ref={ctaRef}
            onClick={handleCTAClick}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-semibold overflow-hidden hover:scale-105 transition-transform duration-300 ease-out"
          >
            <span className="relative z-10">Start Your Fitness Journey</span>
            <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
