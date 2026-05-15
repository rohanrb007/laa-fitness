import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { MoveHorizontal } from 'lucide-react';

const Transformations = () => {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trans-header', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
      
      gsap.from('.trans-slider', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleMove = (e) => {
    if (!isDragging && e.type !== 'mousemove') return;
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
      setSliderPos(percent);
    }
  };

  const handleTouch = (e) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const touch = e.touches[0];
      const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
      const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
      setSliderPos(percent);
    }
  };

  return (
    <section ref={containerRef} className="py-32 px-6 bg-[#05050A] relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 trans-header">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Real Results</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight">The LAA Transformation</h3>
          <p className="text-textLight/60 font-body text-sm mt-4 max-w-xl mx-auto">
            Discipline yields physical truth. Slide to see the difference 90 days of elite coaching and modern equipment can make.
          </p>
        </div>

        {/* Interactive Slider */}
        <div className="max-w-2xl mx-auto">
          <div 
            ref={sliderRef}
            className="trans-slider relative w-full aspect-video rounded-[2rem] overflow-hidden cursor-ew-resize border border-white/10 select-none shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            onMouseMove={handleMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchMove={handleTouch}
          >
          {/* After Image (Background) */}
          <div className="absolute inset-0 w-full h-full">
            <div className="absolute top-6 right-6 z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="text-white font-display font-bold uppercase tracking-widest text-sm">After: Day 90</span>
            </div>
            {/* Replace with real After image */}
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
              alt="After Transformation" 
              className="w-full h-full object-cover grayscale-[20%] contrast-125"
              draggable="false"
            />
          </div>

          {/* Before Image (Foreground, clipped) */}
          <div 
            className="absolute inset-0 w-full h-full border-r-2 border-primary"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <span className="text-white/70 font-display font-bold uppercase tracking-widest text-sm">Before: Day 1</span>
            </div>
            {/* Replace with real Before image */}
            <img 
              src="/images/before-transformation.png" 
              alt="Before Transformation" 
              className="w-full h-full object-cover grayscale opacity-80"
              draggable="false"
            />
            <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white/50 cursor-ew-resize flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-4 border-[#05050A]">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>
        </div>
        </div>

        <div className="mt-12 flex justify-center">
          <p className="text-textLight/40 font-mono text-xs tracking-widest uppercase">
            * Drag slider left and right to compare
          </p>
        </div>
      </div>
    </section>
  );
};

export default Transformations;
