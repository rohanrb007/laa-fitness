import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FacilityZones = () => {
  const containerRef = useRef(null);
  const zonesRef = useRef([]);

  const zones = [
    {
      title: "The Iron Vault",
      subtitle: "Free Weights & Strength",
      desc: "Engineered for raw power. Equipped with calibrated plates, heavy dumbbells, and multiple lifting platforms. This is where strength is built.",
      img: "/images/zone-iron.png",
      reverse: false
    },
    {
      title: "The Engine Room",
      subtitle: "Advanced Cardio",
      desc: "High-intensity output requires high-end machinery. Featuring state-of-the-art curved treadmills, air bikes, and glowing biometric interfaces.",
      img: "/images/zone-engine.png",
      reverse: true
    },
    {
      title: "The Flow Studio",
      subtitle: "Recovery & Flexibility",
      desc: "A tranquil environment designed for decompression. Warm ambient lighting, premium stretching mats, and a quiet atmosphere to heal and prepare for the next session.",
      img: "/images/zone-flow.png",
      reverse: false
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      zonesRef.current.forEach((zone, i) => {
        gsap.from(zone, {
          scrollTrigger: {
            trigger: zone,
            start: "top 75%",
          },
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-background border-t border-white/5 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-24">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Architecture</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight">Explore The Zones</h3>
        </div>

        <div className="space-y-32">
          {zones.map((zone, i) => (
            <div 
              key={i} 
              ref={el => zonesRef.current[i] = el}
              className={`flex flex-col md:flex-row items-center gap-12 lg:gap-20 ${zone.reverse ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Image Block */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                <div className="relative rounded-[2rem] overflow-hidden border border-white/10 aspect-[4/3]">
                  <img 
                    src={zone.img} 
                    alt={zone.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
                </div>
              </div>

              {/* Text Block */}
              <div className="w-full md:w-1/2">
                <div className="font-mono text-primary/50 text-6xl font-black opacity-20 absolute -z-10 -translate-y-8 -translate-x-8">
                  0{i + 1}
                </div>
                <h4 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">
                  {zone.subtitle}
                </h4>
                <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight mb-6 leading-tight">
                  {zone.title}
                </h3>
                <p className="text-textLight/60 font-body text-lg leading-relaxed max-w-lg">
                  {zone.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FacilityZones;
