import React from 'react';

const SocialProofBar = () => {
  const items = [
    "Premium Equipment", "•",
    "Certified Trainers", "•",
    "Modern Facility", "•",
    "Personalized Programs", "•",
    "Nutrition Guidance", "•",
    "Strength & Conditioning", "•"
  ];

  return (
    <div className="w-full bg-background border-y border-white/5 py-4 overflow-hidden relative">
      {/* Edge Fades */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10"></div>

      {/* Ticker Tape */}
      <div className="flex w-[200%] animate-[scroll_30s_linear_infinite]">
        <div className="flex w-1/2 justify-around items-center px-4">
          {items.map((item, idx) => (
            <span key={idx} className={`font-display font-medium text-sm tracking-widest uppercase ${item === '•' ? 'text-primary opacity-50' : 'text-textLight/60'}`}>
              {item}
            </span>
          ))}
        </div>
        <div className="flex w-1/2 justify-around items-center px-4">
          {items.map((item, idx) => (
            <span key={`dup-${idx}`} className={`font-display font-medium text-sm tracking-widest uppercase ${item === '•' ? 'text-primary opacity-50' : 'text-textLight/60'}`}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
};

export default SocialProofBar;
