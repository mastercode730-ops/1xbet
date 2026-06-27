import React from 'react';

const Header = () => {
  return (
    <header className="bg-primary text-white shadow-clean sticky top-0 z-50">
      <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-4 md:px-8 py-3.5">
        {/* Left - Logo */}
        <div className="flex items-center">
          <div className="text-[28px] font-black italic tracking-tighter flex items-center font-display">
            <span className="text-white">1x</span><span className="text-secondary ml-0.5 not-italic font-bold">BET</span>
            {/* Indian flag icon */}
            <img src="https://flagcdn.com/w20/in.png" alt="India" className="w-6 h-4 ml-3 rounded-[2px] shadow-sm ring-1 ring-white/20" />
          </div>
        </div>
        
        {/* Right - Buttons */}
        <div className="flex items-center space-x-3 md:space-x-4">
          <button className="text-white text-xs md:text-sm font-bold border-2 border-white/40 hover:border-white hover:bg-white/10 px-5 md:px-7 py-2 rounded-lg transition-all duration-300">
            Log in
          </button>
          <button className="bg-accent hover:bg-accent-dark text-white text-xs md:text-sm font-bold px-5 md:px-7 py-2 rounded-lg transition-all duration-300 shadow-sm hover:shadow-clean-hover transform hover:-translate-y-0.5">
            Registration
          </button>
        </div>
      </div>
      
      {/* Subnav (Optional/Desktop) */}
      <div className="hidden md:flex bg-white shadow-sm border-b border-border-color">
         <nav className="flex space-x-8 text-[13px] font-bold text-text-muted max-w-[1600px] mx-auto w-full px-8 py-3.5">
            <a href="#" className="hover:text-primary transition-colors uppercase tracking-wide">Sports</a>
            <a href="#" className="text-primary border-b-2 border-primary pb-0.5 uppercase tracking-wide">Live</a>
            <a href="#" className="hover:text-primary transition-colors uppercase tracking-wide">Casino</a>
            <a href="#" className="hover:text-primary transition-colors uppercase tracking-wide">Promo</a>
         </nav>
      </div>
    </header>
  );
};

export default Header;
