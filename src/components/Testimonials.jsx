import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      quote: "The modern equipment and specialized coaching completely changed my approach to fitness. I've built more strength in 3 months here than in 2 years at a commercial gym.",
      author: "Rahul M.",
      role: "Member since 2023"
    },
    {
      quote: "LAA Fitness doesn't just give you a workout plan; they build a discipline system. The environment pushes you to be your absolute best.",
      author: "Sneha P.",
      role: "Personal Training Client"
    },
    {
      quote: "Finding a facility with this level of premium equipment in Talegaon is incredible. The trainers actually care about your form and progress.",
      author: "Amit K.",
      role: "Strength Athlete"
    }
  ];

  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));

  // Auto advance
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 items-center">
        {/* Left Side: Image */}
        <div className="w-full md:w-1/2">
          <div className="relative rounded-[2rem] overflow-hidden border border-white/10 aspect-[4/5]">
            <img src="/images/workout.png" alt="Athlete training" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
          </div>
        </div>

        {/* Right Side: Testimonials */}
        <div className="w-full md:w-1/2">
          <Quote className="w-16 h-16 text-primary/30 mb-10" />
          
          <div className="relative h-[250px] flex items-center">
            {testimonials.map((t, i) => (
              <div 
                key={i}
                className={`absolute top-0 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  i === current ? 'opacity-100 translate-x-0' : 
                  i < current ? 'opacity-0 -translate-x-16 pointer-events-none' : 
                  'opacity-0 translate-x-16 pointer-events-none'
                }`}
              >
                <p className="font-display text-2xl md:text-3xl leading-relaxed text-textLight mb-8">
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-bold text-white text-lg">{t.author}</div>
                  <div className="text-primary text-sm tracking-widest uppercase mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 hover:border-primary transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 hover:border-primary transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
