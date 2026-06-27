import React from 'react';
import { Play, Star, ChevronRight, Flame, Trophy, Target, Circle, Hash, Activity } from 'lucide-react';

const sportsCategories = [
  { name: 'Top Matches', icon: Flame, count: 124 },
  { name: 'Football', icon: Trophy, count: 852 },
  { name: 'Tennis', icon: Circle, count: 341 },
  { name: 'Basketball', icon: Target, count: 156 },
  { name: 'Ice Hockey', icon: Hash, count: 98 },
  { name: 'Volleyball', icon: Activity, count: 45 },
];

const liveMatches = [
  {
    id: 1,
    league: 'T20 World Cup. 2026. Women',
    team1: 'Sri Lanka (Women)',
    team2: 'Scotland (Women)',
    score1: '0/0',
    score2: '79/2 (12.3)',
    time: 'Group stage. Group 2',
    isTop: true,
    hasVideo: true,
    odds: [
      { label: 'W1', value: '1.496' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '2.67' },
      { label: 'IT1 136.5 O', value: '1.87' },
    ]
  },
  {
    id: 2,
    league: 'Vitality Blast',
    team1: 'Hampshire Hawks',
    team2: 'Yorkshire County',
    score1: '0/0',
    score2: '20/1 (4.1)',
    time: '',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'IT2 159.5 O', value: '1.87' },
      { label: 'IT2 159.5 U', value: '1.87' },
      { label: '1', value: '1.32' },
      { label: '2', value: '3.46' },
    ]
  },
  {
    id: 3,
    league: 'Vitality Blast',
    team1: 'Kent Spitfires',
    team2: 'Nottinghamshire Outlaws',
    score1: '0/0',
    score2: '0/0',
    time: '',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '2.015' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '1.83' },
    ]
  },
  {
    id: 10,
    league: 'T20 World Cup',
    team1: 'Australia',
    team2: 'England',
    score1: '120/4',
    score2: '0/0',
    time: 'Group stage',
    isTop: true,
    hasVideo: true,
    odds: [
      { label: 'W1', value: '1.45' },
      { label: 'DRAW', value: '20' },
      { label: 'W2', value: '2.80' },
      { label: 'IT1', value: '1.90' },
    ]
  },
  {
    id: 11,
    league: 'IPL',
    team1: 'Mumbai Indians',
    team2: 'Chennai Super Kings',
    score1: '150/3',
    score2: '0/0',
    time: 'Final',
    isTop: true,
    hasVideo: true,
    odds: [
      { label: 'W1', value: '1.85' },
      { label: 'DRAW', value: '22' },
      { label: 'W2', value: '1.95' },
    ]
  }
];

const sportsMatches = [
  {
    id: 4,
    league: '1st test',
    team1: 'Sri Lanka A',
    team2: 'India A',
    score1: '',
    score2: '',
    time: '27/06 09:30',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'IT1 363.5 O', value: '1.86' },
      { label: 'IT1 363.5 U', value: '1.801' },
      { label: '1', value: '4.99' },
      { label: '2', value: '1.158' },
    ]
  },
  {
    id: 5,
    league: 'India. Andhra Premier League',
    team1: 'Simhadri Vizag Lions',
    team2: 'Tungabhadra Warriors',
    score1: '',
    score2: '',
    time: '27/06 14:00',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '1.625' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '2.268' },
      { label: '1', value: '1.622' },
      { label: '2', value: '2.263' },
    ]
  },
  {
    id: 6,
    league: 'India. Telangana League',
    team1: 'Hyderabad E-Champions',
    team2: 'Medak Falcons',
    score1: '',
    score2: '',
    time: '27/06 14:15',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '1.653' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '2.205' },
    ]
  },
  {
    id: 12,
    league: 'Premier League',
    team1: 'Arsenal',
    team2: 'Chelsea',
    score1: '',
    score2: '',
    time: '28/06 20:00',
    isTop: true,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '2.10' },
      { label: 'DRAW', value: '3.40' },
      { label: 'W2', value: '3.50' },
    ]
  },
  {
    id: 13,
    league: 'La Liga',
    team1: 'Real Madrid',
    team2: 'Barcelona',
    score1: '',
    score2: '',
    time: '29/06 21:00',
    isTop: true,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '1.90' },
      { label: 'DRAW', value: '3.60' },
      { label: 'W2', value: '4.00' },
    ]
  }
];

const cricketMatches = [
  {
    id: 7,
    league: 'T20 World Cup. 2026. Women',
    team1: 'Sri Lanka (Women)',
    team2: 'Scotland (Women)',
    score1: '0/0',
    score2: '83/2 (12.4)',
    time: 'Group stage. Group 2',
    isTop: true,
    hasVideo: true,
    odds: [
      { label: 'W1', value: '1.545' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '2.52' },
      { label: 'W1', value: '1.54' },
      { label: 'W2', value: '2.51' },
    ]
  },
  {
    id: 8,
    league: 'Vitality Blast',
    team1: 'Glamorgan County',
    team2: 'Middlesex',
    score1: '0/0',
    score2: '98/4 (12.0)',
    time: '',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '1.245' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '4.19' },
      { label: 'W1', value: '1.24' },
      { label: 'W2', value: '4.18' },
    ]
  },
  {
    id: 9,
    league: 'Vitality Blast',
    team1: 'Leicestershire Foxes',
    team2: 'Lancashire Lightning',
    score1: '',
    score2: '',
    time: '',
    isTop: false,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '2.725' },
      { label: 'DRAW', value: '25' },
      { label: 'W2', value: '1.48' },
    ]
  },
  {
    id: 14,
    league: 'T20 Blast',
    team1: 'Surrey',
    team2: 'Sussex',
    score1: '45/0',
    score2: '0/0',
    time: 'Live',
    isTop: true,
    hasVideo: true,
    odds: [
      { label: 'W1', value: '1.60' },
      { label: 'DRAW', value: '20' },
      { label: 'W2', value: '2.40' },
    ]
  },
  {
    id: 15,
    league: 'Big Bash League',
    team1: 'Sydney Sixers',
    team2: 'Perth Scorchers',
    score1: '',
    score2: '',
    time: 'Tomorrow',
    isTop: true,
    hasVideo: false,
    odds: [
      { label: 'W1', value: '1.95' },
      { label: 'DRAW', value: '15' },
      { label: 'W2', value: '1.85' },
    ]
  }
];

const casinoGames = [
  { id: 1, name: 'Aviatrix', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=150&fit=crop' },
  { id: 2, name: 'Code of Fortune', img: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=300&h=150&fit=crop' },
  { id: 3, name: 'Juicy Fruits', img: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=300&h=150&fit=crop' },
  { id: 4, name: 'Buffalo Wild', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=150&fit=crop' },
  { id: 5, name: 'Shining Crown', img: 'https://images.unsplash.com/photo-1605870445919-838d190e8e1b?w=300&h=150&fit=crop' }
];

const liveGames = [
  { id: 1, name: '1XBET FC Barcelona...', img: 'https://images.unsplash.com/photo-1605870445919-838d190e8e1b?w=300&h=150&fit=crop' },
  { id: 2, name: 'Venice Blackjack VIP', img: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=300&h=150&fit=crop' },
  { id: 3, name: 'Bonus Auto Roulette', img: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=300&h=150&fit=crop' },
  { id: 4, name: 'Golden Blackjack', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=150&fit=crop' }
];

const MatchCard = ({ match }) => {
  return (
    <div className="bg-white rounded-xl mb-4 overflow-hidden flex-shrink-0 w-[85vw] md:w-auto flex flex-col group transition-all duration-300 hover:shadow-clean-hover shadow-clean border border-border-color">
      
      <div className="px-5 py-3 flex items-center justify-between border-b border-border-color bg-surface-light">
        <div className="flex items-center text-[11px] text-text-muted font-bold tracking-wider uppercase">
           <svg width="14" height="14" className="mr-2 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2L20 8L8 20L2 14L14 2ZM18 6L16 4L6 14L8 16L18 6Z"/></svg>
           {match.isTop && <span className="bg-accent text-white text-[9px] font-bold px-2 py-1 rounded-sm mr-2 shadow-sm">TOP</span>}
           {match.time && !match.score1 ? match.time : <span className="text-accent-dark">Event in progress</span>}
        </div>
        <div className="flex items-center space-x-4">
          {match.hasVideo && <Play size={16} className="text-secondary hover:text-primary cursor-pointer fill-current transition-colors" />}
          <Star size={16} className="text-text-muted hover:text-yellow-400 cursor-pointer transition-colors" strokeWidth={2} />
        </div>
      </div>
      
      <div className="px-5 pt-4 pb-5 border-b border-border-color flex-1">
        {match.score1 ? (
          <div className="text-[13px] text-primary mb-4 truncate font-bold">{match.league}</div>
        ) : (
          <div className="text-[13px] text-text-main mb-4 truncate font-bold">{match.team1} <span className="text-text-muted font-normal mx-1">vs</span> {match.team2}</div>
        )}
        
        {match.score1 ? (
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center text-[14px] font-bold text-text-main">
                 <div className="w-2 h-2 rounded-full bg-accent mr-3"></div>
                 {match.team1}
              </div>
              <div className="text-[14px] font-black text-text-main">{match.score1}</div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center text-[14px] font-bold text-text-main">
                 <div className="w-2 h-2 rounded-full bg-primary mr-3"></div>
                 {match.team2}
              </div>
              <div className="text-[14px] font-black text-text-main">{match.score2}</div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center text-[14px] font-bold text-text-main">
              <div className="w-2 h-2 rounded-full bg-accent mr-3"></div>
              {match.team1}
            </div>
            <div className="flex items-center text-[14px] font-bold text-text-main">
              <div className="w-2 h-2 rounded-full bg-primary mr-3"></div>
              {match.team2}
            </div>
          </div>
        )}
        {match.score1 && match.time && <div className="text-[11px] text-text-muted mt-4 font-semibold uppercase">{match.time}</div>}
        {!match.score1 && <div className="text-[11px] text-text-muted mt-4 font-semibold uppercase">{match.league}</div>}
      </div>

      <div className="flex overflow-x-auto no-scrollbar gap-2 p-3 bg-surface-light">
        {match.odds.map((odd, i) => (
          <div key={i} className="flex-1 min-w-[60px] bg-white border border-border-color rounded-md flex flex-col items-center justify-center py-2 cursor-pointer hover:bg-primary/5 hover:border-primary transition-all duration-300 px-1 shadow-sm">
            <div className="text-[10px] text-text-muted mb-1 truncate w-full text-center">{odd.label}</div>
            <div className="text-[14px] font-black text-text-main">{odd.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SectionHeader = ({ title, count }) => (
  <div className="flex justify-between items-center px-2 md:px-0 py-5 mt-4 mb-2">
    <div className="flex items-center text-text-main font-black text-xl tracking-wider uppercase">
       {title} {count && <span className="ml-3 text-text-muted font-bold text-sm bg-surface-light px-3 py-1 rounded-full border border-border-color">({count})</span>}
    </div>
    <a href="#" className="text-[13px] font-bold text-primary flex items-center hover:text-secondary transition-colors group">
      MORE {title} <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
    </a>
  </div>
);

const GameCard = ({ game }) => (
  <div className="bg-white rounded-xl overflow-hidden flex-shrink-0 w-[150px] md:w-[180px] mr-4 shadow-clean border border-border-color cursor-pointer group hover:shadow-clean-hover transition-all duration-300">
    <div className="relative h-[110px] md:h-[130px] overflow-hidden">
      <img src={game.img} alt={game.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
    </div>
    <div className="p-4 text-center border-t border-border-color">
      <div className="text-[13px] font-bold text-text-main truncate group-hover:text-primary transition-colors">{game.name}</div>
    </div>
  </div>
);

const MainFeed = () => {
  return (
    <main className="w-full pb-10">
      
      {/* Sports Categories (Replaces old sidebar) */}
      <div className="flex overflow-x-auto no-scrollbar gap-3 pb-6 px-2 md:px-0">
        {sportsCategories.map((sport, i) => {
          const Icon = sport.icon;
          return (
            <div key={i} className="flex items-center gap-2 bg-white px-4 py-3 rounded-full shadow-sm border border-border-color flex-shrink-0 cursor-pointer hover:border-primary hover:shadow-clean transition-all group">
              <Icon size={18} className={`transition-colors ${i === 0 ? 'text-accent' : 'text-text-muted group-hover:text-primary'}`} />
              <span className={`text-[13px] font-bold whitespace-nowrap transition-colors ${i === 0 ? 'text-text-main' : 'text-text-muted group-hover:text-text-main'}`}>
                {sport.name}
              </span>
              <span className="text-[10px] font-bold text-text-muted bg-surface-light px-2 py-0.5 rounded-full ml-1">
                {sport.count}
              </span>
            </div>
          );
        })}
      </div>

      <SectionHeader title="LIVE" count={916} />
      <div className="flex overflow-x-auto no-scrollbar pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 md:gap-5 px-2 md:px-0">
        {liveMatches.map(match => (
          <MatchCard key={`live-${match.id}`} match={match} />
        ))}
      </div>
      
      <div className="bg-white py-5 text-center text-[14px] font-bold text-primary my-8 shadow-clean border border-primary/20 cursor-pointer hover:bg-surface-light transition-all duration-300 mx-2 md:mx-0 rounded-2xl flex items-center justify-center group">
         Live accumulators of the day (2) <span className="ml-3 bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">›</span>
      </div>

      <SectionHeader title="SPORTS" count={7032} />
      <div className="flex overflow-x-auto no-scrollbar pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 md:gap-5 px-2 md:px-0">
        {sportsMatches.map(match => (
          <MatchCard key={`sports-${match.id}`} match={match} />
        ))}
      </div>

      <div className="relative p-8 my-8 mx-2 md:mx-0 shadow-clean border border-border-color rounded-2xl cursor-pointer hover:shadow-clean-hover transition-all bg-white group overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-primary/5 to-transparent"></div>
        <div className="flex items-center justify-between relative z-10">
          <div>
            <h3 className="text-xl font-black text-primary mb-2">Accumulators of the Day</h3>
            <p className="text-[14px] text-text-muted font-medium max-w-md">Bet using ready-made bet slips on the 2026 World Cup and other events</p>
          </div>
          <div className="w-16 h-16 bg-surface-light border border-border-color rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-primary/5 transition-colors shadow-sm">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg>
          </div>
        </div>
      </div>

      <SectionHeader title="CRICKET" count={55} />
      <div className="flex overflow-x-auto no-scrollbar pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 md:gap-5 px-2 md:px-0">
        {cricketMatches.map(match => (
          <MatchCard key={`cricket-${match.id}`} match={match} />
        ))}
      </div>

      <SectionHeader title="CASINO" />
      <div className="flex overflow-x-auto no-scrollbar pb-8 px-2 md:px-0 pt-2">
        {casinoGames.map(game => (
          <GameCard key={`casino-${game.id}`} game={game} />
        ))}
      </div>

      <SectionHeader title="1XLIVE" />
      <div className="flex overflow-x-auto no-scrollbar pb-8 px-2 md:px-0 pt-2">
        {liveGames.map(game => (
          <GameCard key={`livegame-${game.id}`} game={game} />
        ))}
      </div>
    </main>
  );
};

export default MainFeed;
