import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Dumbbell, Activity, Flame, Utensils, HeartPulse, Clock } from 'lucide-react';

const Features = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
            toggleActions: "play none none reverse"
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: (i % 3) * 0.15
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Personal Training",
      desc: "One-on-one expert coaching tailored to your specific goals and biology.",
      icon: <Dumbbell className="w-6 h-6 text-primary" />,
      tag: "01"
    },
    {
      title: "Fat Loss Programs",
      desc: "Science-backed nutrition and high-intensity regimens for rapid recomposition.",
      icon: <Flame className="w-6 h-6 text-primary" />,
      tag: "02"
    },
    {
      title: "Modern Equipment",
      desc: "State-of-the-art machines and free weights imported for elite performance.",
      icon: <Activity className="w-6 h-6 text-primary" />,
      tag: "03"
    },
    {
      title: "Nutrition Planning",
      desc: "Custom macros and meal timing designed to fuel your workouts and recovery.",
      icon: <Utensils className="w-6 h-6 text-primary" />,
      tag: "04"
    },
    {
      title: "Recovery Hub",
      desc: "Access to contrast therapy, stretching zones, and massage tools to heal faster.",
      icon: <HeartPulse className="w-6 h-6 text-primary" />,
      tag: "05"
    },
    {
      title: "24/7 Access",
      desc: "Train on your own schedule. Secure, round-the-clock facility access.",
      icon: <Clock className="w-6 h-6 text-primary" />,
      tag: "06"
    }
  ];

  return (
    <section id="features" ref={containerRef} className="py-32 px-6 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">The Advantage</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight">Engineered for Results</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <div 
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="group relative bg-cardBg rounded-[2rem] p-8 border border-white/5 hover:border-primary/30 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute top-8 right-8 font-mono text-xs text-white/20 font-bold">{feat.tag}</div>
              
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 ease-out">
                {feat.icon}
              </div>
              
              <h4 className="font-display text-xl font-bold text-white mb-3">{feat.title}</h4>
              <p className="text-textLight/60 font-body text-sm leading-relaxed">{feat.desc}</p>

              {/* Decorative hover effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
