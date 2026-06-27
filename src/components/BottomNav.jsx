import React from 'react';
import { Trophy, Dices, Receipt, User, Menu } from 'lucide-react';

const BottomNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border-color flex justify-between items-center px-4 z-50 h-[70px] pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <button className="flex flex-col items-center justify-center flex-1 text-primary hover:text-secondary transition-colors group">
        <Trophy size={24} className="mb-1 fill-current group-hover:-translate-y-1 transition-transform" />
        <span className="text-[10px] font-bold">Sports</span>
      </button>
      <button className="flex flex-col items-center justify-center flex-1 text-text-muted hover:text-primary transition-colors group">
        <Dices size={24} className="mb-1 group-hover:-translate-y-1 transition-transform" strokeWidth={1.5} />
        <span className="text-[10px] font-bold">Casino</span>
      </button>
      
      {/* Center Action Button */}
      <button className="flex flex-col items-center justify-center flex-1 relative group">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center -mt-8 border-4 border-background shadow-clean group-hover:bg-secondary transition-colors relative">
          <div className="absolute top-0 right-0 bg-red-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">1</div>
          <Receipt size={26} className="text-white" />
        </div>
        <span className="text-[10px] font-bold mt-1 text-text-main">Bet slip</span>
      </button>
      
      <button className="flex flex-col items-center justify-center flex-1 text-text-muted hover:text-primary transition-colors group">
        <User size={24} className="mb-1 group-hover:-translate-y-1 transition-transform" strokeWidth={1.5} />
        <span className="text-[10px] font-bold">Log in</span>
      </button>
      <button className="flex flex-col items-center justify-center flex-1 text-text-muted hover:text-primary transition-colors group">
        <Menu size={24} className="mb-1 group-hover:-translate-y-1 transition-transform" strokeWidth={1.5} />
        <span className="text-[10px] font-bold">Menu</span>
      </button>
    </div>
  );
};

export default BottomNav;
