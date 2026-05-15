import React, { useState } from 'react';

const FitnessTracker = () => {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState('1.2');
  const [calories, setCalories] = useState(null);

  const calculateTDEE = (e) => {
    e.preventDefault();
    if (weight > 0 && height > 0 && age > 0) {
      // Mifflin-St Jeor Equation
      let bmr = (10 * weight) + (6.25 * height) - (5 * age);
      bmr = gender === 'male' ? bmr + 5 : bmr - 161;
      
      const tdee = Math.round(bmr * parseFloat(activity));
      setCalories(tdee);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#080810] border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Fitness Tracker</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-textLight">Daily Macro Calculator</h3>
          <p className="text-textLight/60 font-body text-sm mt-4 max-w-xl mx-auto">
            Calculate your Total Daily Energy Expenditure (TDEE) to understand exactly how many calories you need to consume to maintain, lose, or gain weight.
          </p>
        </div>

        <div className="bg-cardBg rounded-[2rem] border border-white/5 p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-3/5">
            <form onSubmit={calculateTDEE} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-textLight/60 uppercase mb-2">Gender</label>
                  <select 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono text-textLight/60 uppercase mb-2">Age</label>
                  <input 
                    type="number" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-textLight/60 uppercase mb-2">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-textLight/60 uppercase mb-2">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-mono text-textLight/60 uppercase mb-2">Activity Level</label>
                <select 
                  value={activity} 
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                >
                  <option value="1.2">Sedentary (Little or no exercise)</option>
                  <option value="1.375">Lightly active (Exercise 1-3 days/week)</option>
                  <option value="1.55">Moderately active (Exercise 3-5 days/week)</option>
                  <option value="1.725">Very active (Hard exercise 6-7 days/week)</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl transition-colors text-lg">
                Calculate Macros
              </button>
            </form>
          </div>

          <div className="w-full lg:w-2/5 flex flex-col items-center justify-center p-8 bg-background/80 rounded-3xl border border-white/5 min-h-[350px]">
            {calories ? (
              <div className="w-full animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-8">
                  <div className="text-sm font-mono text-textLight/60 uppercase tracking-widest mb-2">Maintenance Calories</div>
                  <div className="text-5xl md:text-6xl font-display font-bold text-primary">{calories} <span className="text-lg text-white">kcal</span></div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-xl flex justify-between items-center border border-white/5">
                    <span className="text-sm text-textLight/80">Weight Loss</span>
                    <span className="font-bold text-white">{calories - 500} kcal</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl flex justify-between items-center border border-white/5">
                    <span className="text-sm text-textLight/80">Muscle Gain</span>
                    <span className="font-bold text-white">{calories + 300} kcal</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-textLight/30 font-mono text-sm uppercase tracking-widest text-center">
                Enter your metrics to reveal<br/>your daily targets
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FitnessTracker;
