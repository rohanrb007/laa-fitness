import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Gallery = () => {
  const containerRef = useRef(null);

  const images = [
    "/images/gallery-1.png",
    "/images/gallery-2.png",
    "/images/gallery-3.png",
    "/images/gallery-4.png"
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-img', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-background relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">The Facility</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight">Inside LAA Fitness</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((src, i) => (
            <div key={i} className={`gallery-img relative overflow-hidden rounded-2xl group ${i === 0 || i === 3 ? 'md:col-span-2 lg:col-span-2' : ''} aspect-[4/3] lg:aspect-auto lg:h-[300px]`}>
              <img 
                src={src} 
                alt={`Gym facility ${i+1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-mono text-sm tracking-widest">VIEW</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
