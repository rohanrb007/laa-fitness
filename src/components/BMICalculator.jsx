import React, { useState } from 'react';

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);
      
      if (bmiValue < 18.5) setStatus('Underweight');
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setStatus('Normal weight');
      else if (bmiValue >= 25 && bmiValue <= 29.9) setStatus('Overweight');
      else setStatus('Obese');
    }
  };

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto bg-cardBg rounded-[2rem] border border-white/5 p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/2">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Assessment</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-textLight mb-4">Calculate Your BMI</h3>
          <p className="text-textLight/60 font-body text-sm mb-8 leading-relaxed">
            Body Mass Index is a simple calculation using a person's height and weight. Find out your baseline before starting your transformation.
          </p>

          <form onSubmit={calculateBMI} className="space-y-4">
            <div className="flex gap-4">
              <input 
                type="number" 
                placeholder="Weight (kg)" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                required
              />
              <input 
                type="number" 
                placeholder="Height (cm)" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>
            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-xl transition-colors">
              Calculate Now
            </button>
          </form>
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-background/50 rounded-3xl border border-white/5 min-h-[250px]">
          {bmi ? (
            <div className="text-center animate-in fade-in zoom-in duration-300">
              <div className="text-6xl font-display font-bold text-white mb-2">{bmi}</div>
              <div className="text-xl font-medium text-primary uppercase tracking-widest">{status}</div>
            </div>
          ) : (
            <div className="text-textLight/30 font-mono text-sm uppercase tracking-widest text-center">
              Enter details to see<br/>your results
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
