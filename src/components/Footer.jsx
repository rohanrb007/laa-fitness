import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#05050A] rounded-t-[3.5rem] pt-20 pb-10 px-6 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="mb-6 flex items-center gap-4">
              <img src="/images/logo.jpg" alt="LAA Fitness Logo" className="h-16 w-auto rounded-xl" />
              <div className="text-3xl font-display font-bold text-white">
                LAA <span className="text-primary">FITNESS</span>
              </div>
            </div>
            <p className="text-textLight/50 text-sm leading-relaxed max-w-sm mb-6">
              Kakasaheb Khalde Nagar, near Mantra360city,<br/>
              Rajgurav Colony, Talegaon Dabhade R,<br/>
              Maharashtra 410506
            </p>
            <div className="flex items-center gap-3 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-white/60 font-mono text-xs tracking-widest uppercase">Facility Active</span>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="text-white font-bold mb-6 font-display">Navigation</h4>
            <ul className="space-y-4 text-sm text-textLight/50">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#stats" className="hover:text-primary transition-colors">Facility</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors">Results</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6 font-display">Contact</h4>
            <ul className="space-y-4 text-sm text-textLight/50">
              <li>Phone: +91 9270068202</li>
              <li>Email: info@laafitness.in</li>
              <li>Open Mon-Sat: 6:00 AM - 10:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-textLight/30 font-mono">
          <div>&copy; {year} LAA Fitness. All rights reserved.</div>
          <div className="hover:text-white transition-colors cursor-pointer">Built with precision.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
