import React from 'react';
import { Smartphone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 bg-white border-t border-border-color pb-28 md:pb-16 pt-12">
      <div className="text-center text-sm font-black text-text-main mb-8 tracking-widest uppercase">Download Mobile App</div>
      
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 px-6 mb-12 max-w-lg mx-auto">
        <button className="flex-1 bg-surface-light border border-border-color hover:border-accent hover:bg-accent/5 text-text-main py-4 rounded-xl font-bold text-[13px] flex items-center justify-center transition-all group shadow-sm hover:shadow-clean">
            <Smartphone size={20} className="mr-3 text-accent group-hover:scale-110 transition-transform" />
            ANDROID
        </button>
        <button className="flex-1 bg-surface-light border border-border-color hover:border-primary hover:bg-primary/5 text-text-main py-4 rounded-xl font-bold text-[13px] flex items-center justify-center transition-all group shadow-sm hover:shadow-clean">
            <Smartphone size={20} className="mr-3 text-primary group-hover:scale-110 transition-transform" />
            IOS
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 px-8 py-12 border-t border-b border-border-color/50 text-[13px] bg-surface-light max-w-7xl mx-auto rounded-3xl mb-8">
        <div>
          <h4 className="font-black text-text-main mb-5 uppercase tracking-widest text-sm">Information</h4>
          <ul className="space-y-4 text-text-muted font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-text-main mb-5 uppercase tracking-widest text-sm">Betting</h4>
          <ul className="space-y-4 text-text-muted font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">Sports</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Live</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Multi-LIVE</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-text-main mb-5 uppercase tracking-widest text-sm">Games</h4>
          <ul className="space-y-4 text-text-muted font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">Casino</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Live Casino</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black text-text-main mb-5 uppercase tracking-widest text-sm">Statistics</h4>
          <ul className="space-y-4 text-text-muted font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">Match Results</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Leaderboards</a></li>
          </ul>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center text-xs font-medium text-text-muted px-10 mt-8 max-w-7xl mx-auto gap-6">
          <div className="flex items-center gap-5">
            <span className="border border-border-color text-text-main px-3 py-1.5 rounded shadow-sm bg-white font-black text-[13px]">18+</span>
            <div className="flex items-center text-text-main bg-white px-4 py-1.5 rounded-full border border-border-color cursor-pointer hover:border-primary transition-colors shadow-sm font-bold">
              <img src="https://flagcdn.com/w20/gb.png" alt="EN" className="w-5 h-3.5 mr-2.5 rounded-sm shadow-sm" />
              EN
            </div>
          </div>
          <a href="#" className="hover:text-primary transition-colors font-bold underline underline-offset-4">Go to the full version of the website</a>
      </div>
    </footer>
  );
};

export default Footer;
