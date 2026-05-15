import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Stats = () => {
  const containerRef = useRef(null);
  const numRefs = useRef([]);

  const stats = [
    { val: 1500, label: "Active Members", suffix: "+" },
    { val: 12, label: "Certified Coaches", suffix: "" },
    { val: 50, label: "Weekly Classes", suffix: "+" },
    { val: 24, label: "Hour Access", suffix: "/7" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      numRefs.current.forEach((el, i) => {
        const target = stats[i].val;
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
          innerHTML: target,
          duration: 2,
          ease: "power3.out",
          snap: { innerHTML: 1 },
          onUpdate: function() {
            el.innerHTML = Math.round(el.innerHTML);
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={containerRef} className="py-20 px-6 bg-[#0B0B14]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        {stats.map((stat, i) => (
          <div key={i} className="text-center w-full">
            <div className="font-display text-5xl md:text-6xl font-bold text-white mb-2 flex justify-center items-baseline">
              <span ref={el => numRefs.current[i] = el}>0</span>
              <span className="text-primary text-3xl ml-1">{stat.suffix}</span>
            </div>
            <div className="text-sm font-medium text-textLight/50 tracking-widest uppercase">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
