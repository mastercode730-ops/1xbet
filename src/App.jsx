import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainFeed from './components/MainFeed';
import BetSlip from './components/BetSlip';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-text-main flex flex-col font-sans pb-20 md:pb-0 overflow-x-hidden">
      <Header />
      
      <div className="flex-1 w-full max-w-[1600px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col md:flex-row relative gap-6 lg:gap-8">
        
        {/* Center Feed */}
        <div className="flex-1 w-full min-w-0">
          <MainFeed />
          <Footer />
        </div>

        {/* Right Sidebar (Bet Slip) - Desktop */}
        <div className="hidden lg:block w-72 flex-shrink-0 sticky top-[72px] h-[calc(100vh-80px)] overflow-y-auto no-scrollbar">
          <BetSlip />
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

export default App;
