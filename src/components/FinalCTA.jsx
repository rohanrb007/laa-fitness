import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MessageCircle } from 'lucide-react';

const FinalCTA = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919270068202', '_blank');
  };

  return (
    <section ref={containerRef} className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto cta-content">
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full">
            <img src="/images/equipment.png" alt="Equipment" className="w-full h-full object-cover mix-blend-overlay opacity-30 scale-110" />
            <div className="absolute inset-0 bg-primary/40 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Defy Your Limits?
            </h2>
            <p className="text-white/80 font-body text-lg md:text-xl mb-10 max-w-xl mx-auto">
              Join LAA Fitness today and start your journey with expert coaching, modern equipment, and a community built on discipline.
            </p>
            
            <button 
              onClick={handleWhatsApp}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-background text-white rounded-full font-bold text-lg overflow-hidden hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(0,0,0,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
              </span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
            <div className="mt-6 text-white/60 font-mono text-sm tracking-widest">+91 9270068202</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
