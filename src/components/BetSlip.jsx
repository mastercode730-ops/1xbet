import React from 'react';
import { Settings, Trash2 } from 'lucide-react';

const BetSlip = () => {
  return (
    <aside className="w-full bg-surface shadow-clean rounded-2xl overflow-hidden flex flex-col h-full border border-border-color/50">
      {/* Header */}
      <div className="bg-primary text-white p-5 flex justify-between items-center border-b border-primary/20 relative">
        <div className="flex items-center gap-3">
          <h2 className="text-[13px] font-black uppercase tracking-widest text-white">Bet Slip</h2>
          <span className="bg-accent text-white text-[11px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
            1
          </span>
        </div>
        <div className="flex gap-2 z-10">
          <button className="text-white/80 hover:text-white transition-colors p-1.5 rounded hover:bg-white/10"><Settings size={18} /></button>
          <button className="text-white/80 hover:text-red-300 transition-colors p-1.5 rounded hover:bg-white/10"><Trash2 size={18} /></button>
        </div>
      </div>

      {/* Selected Bets */}
      <div className="flex-1 overflow-y-auto p-4 no-scrollbar bg-surface-light">
        <div className="bg-white border border-border-color rounded-xl p-4 relative group shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-clean">
          <button className="absolute top-3 right-3 text-text-muted opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all">
            &times;
          </button>
          <div className="text-[11px] font-bold text-primary mb-1.5 uppercase tracking-wider">W1</div>
          <div className="text-sm font-bold text-text-main mb-1.5">Sri Lanka (Women)</div>
          <div className="text-xs text-text-muted mb-4 line-clamp-1">T20 World Cup. 2026. Women</div>
          
          <div className="flex justify-between items-end border-t border-border-color/50 pt-3">
            <span className="text-[11px] text-text-muted uppercase tracking-wider font-bold">Odds</span>
            <span className="text-xl font-black text-primary">1.545</span>
          </div>
        </div>
      </div>

      {/* Bottom Action Area */}
      <div className="p-5 bg-white border-t border-border-color">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-bold text-text-muted uppercase tracking-wider">Total Odds</span>
          <span className="text-2xl font-black text-text-main">1.545</span>
        </div>

        <div className="relative mb-5 group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold text-lg">₹</span>
          <input 
            type="text" 
            defaultValue="1000"
            className="w-full bg-surface-light border border-border-color rounded-xl py-4 pl-10 pr-4 text-text-main font-bold text-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner"
          />
        </div>

        <button className="w-full bg-accent hover:bg-accent-dark text-white font-black py-4 rounded-xl shadow-clean transition-all duration-300 text-[15px] uppercase tracking-widest transform hover:-translate-y-0.5">
          Place a bet
        </button>
      </div>
    </aside>
  );
};

export default BetSlip;
