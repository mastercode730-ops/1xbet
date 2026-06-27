import React from 'react';
import { Flame, Trophy, Target, Circle, Hash, Activity } from 'lucide-react';

const sports = [
  { name: 'Top Matches', icon: Flame, count: 124 },
  { name: 'Football', icon: Trophy, count: 852 },
  { name: 'Tennis', icon: Circle, count: 341 },
  { name: 'Basketball', icon: Target, count: 156 },
  { name: 'Ice Hockey', icon: Hash, count: 98 },
  { name: 'Volleyball', icon: Activity, count: 45 },
];

const Sidebar = () => {
  return (
    <aside className="w-full bg-surface shadow-clean rounded-2xl overflow-hidden border border-border-color/50">
      {/* Header */}
      <div className="bg-primary text-white px-5 py-4 font-black text-[13px] flex justify-between items-center tracking-wider">
        <span>SPORTS</span>
        <span className="text-[10px] bg-accent text-white px-2.5 py-1 rounded-full font-bold shadow-sm">LIVE</span>
      </div>
      
      {/* List */}
      <div className="flex flex-col py-3">
        {sports.map((sport, i) => {
          const Icon = sport.icon;
          return (
            <a key={i} href="#" className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-light transition-all duration-300 group">
              <div className="flex items-center gap-4">
                <Icon size={20} className="text-text-muted group-hover:text-primary transition-colors duration-300 group-hover:scale-110" />
                <span className="font-semibold text-sm text-text-main group-hover:text-primary transition-colors duration-300">{sport.name}</span>
              </div>
              <span className="text-[11px] font-bold text-text-muted bg-background px-3 py-1 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                {sport.count}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
