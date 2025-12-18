
import React, { useState, useEffect } from 'react';
import { Doodle } from '../components/Doodle';
import { HanddrawnBox } from '../components/HanddrawnBox';

const Home: React.FC = () => {
  const [invention, setInvention] = useState<'lamp' | 'filter' | 'robot'>('lamp');
  const [coins, setCoins] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setInvention(prev => {
        if (prev === 'lamp') return 'robot';
        if (prev === 'robot') return 'lamp';
        return 'lamp';
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const dropCoin = () => {
    setCoins(prev => [...prev, Date.now()]);
    setTimeout(() => {
      setCoins(prev => prev.slice(1));
    }, 1000);
  };

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-10 relative">
        <div className="relative w-64 h-64 md:w-96 md:h-96">
          <Doodle type="gear" className="absolute inset-0 opacity-10 animate-[spin_10s_linear_infinite]" color="#6B21A8" />
          <Doodle type="awo" className="absolute inset-0 p-10" animate />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/50 rounded-lg p-2 border-2 border-purple-200 transform rotate-12">
            <p className="text-xs mb-1 font-bold">Current Project:</p>
            <Doodle type={invention} className="w-full h-full" animate />
          </div>
        </div>

        <div className="max-w-2xl mt-8">
          <div className="relative inline-block px-8 py-4 mb-4">
            <h2 className="text-4xl md:text-6xl hand-drawn-bold font-black text-purple-900 leading-tight">
              WELCOME TO AWO'S FUTURE LAB
            </h2>
            <svg className="absolute inset-0 w-full h-full -z-10" viewBox="0 0 100 40" preserveAspectRatio="none">
              <path d="M5 5 L95 5 L95 35 L5 35 Z" fill="#f3e8ff" stroke="#6B21A8" strokeWidth="2" strokeDasharray="5 5" />
            </svg>
          </div>
          <p className="text-xl md:text-2xl text-purple-800/80">
            Purple Pennytech: Building smart things for smart kids in Accra and beyond.
          </p>
        </div>
      </section>

      {/* Product Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        {/* Arrows for Desktop */}
        <div className="hidden md:block absolute top-1/2 left-1/4 -translate-y-1/2 w-20">
          <Doodle type="arrow" className="w-full" />
        </div>
        <div className="hidden md:block absolute top-1/2 right-1/4 -translate-y-1/2 w-20 rotate-180">
          <Doodle type="arrow" className="w-full" />
        </div>

        {/* Zone 1: Toy Labs */}
        <div className="flex flex-col items-center text-center space-y-4 group">
          <div className="relative w-full h-48 bg-white/40 border-2 border-dashed border-purple-200 rounded-xl overflow-hidden p-4">
            <Doodle type="trotro" className="w-full h-full transform group-hover:scale-110 transition-transform" />
            <div className="absolute top-2 right-2 p-1 bg-yellow-100 border border-yellow-300 -rotate-6">
              <span className="text-[10px] text-yellow-800">GH-ACCRA</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold">Pennytech Toy Labs</h3>
          <p className="text-sm">Messy workbenches and LEGO trotros. We build what we see.</p>
          <HanddrawnBox type="button" className="mt-2 text-sm font-bold">
            READ AWO'S STORIES
          </HanddrawnBox>
        </div>

        {/* Zone 2: Smart Spoon */}
        <div className="flex flex-col items-center text-center space-y-4 group">
          <div className="relative w-full h-48 bg-white/40 border-2 border-dashed border-purple-200 rounded-xl overflow-hidden p-4">
             <div className="flex justify-center items-center h-full">
                <Doodle type="broccoli" className="w-20 h-20 animate-bounce" />
             </div>
             <p className="absolute bottom-2 left-0 w-full text-[10px] uppercase font-bold tracking-widest text-green-700">Eat Your Plantain!</p>
          </div>
          <h3 className="text-2xl font-bold">Nutrition is a Game</h3>
          <p className="text-sm">Smart Spoon makes local veggies dance. No more boring soup!</p>
          <HanddrawnBox type="button" className="mt-2 text-sm font-bold bg-purple-50">
            COOK WITH US (GET THE APP)
          </HanddrawnBox>
        </div>

        {/* Zone 3: Fintech */}
        <div className="flex flex-col items-center text-center space-y-4 group" onMouseEnter={dropCoin}>
          <div className="relative w-full h-48 bg-white/40 border-2 border-dashed border-purple-200 rounded-xl overflow-hidden p-4">
            <Doodle type="susu" className="w-full h-full" animate />
            {coins.map(id => (
              <div key={id} className="absolute left-1/2 top-0 -translate-x-1/2 animate-[bounce_1s_ease-in-out]">
                <div className="w-4 h-4 rounded-full bg-yellow-400 border border-yellow-600 flex items-center justify-center text-[8px] font-bold">¢</div>
              </div>
            ))}
          </div>
          <h3 className="text-2xl font-bold">Saving for the Future</h3>
          <p className="text-sm">Your digital Susu box. Learn to save before you're a "big man".</p>
          <HanddrawnBox type="button" className="mt-2 text-sm font-bold">
            START YOUR SUSU
          </HanddrawnBox>
        </div>
      </section>

      {/* Footer Blueprint */}
      <section className="pt-20 border-t-2 border-purple-300 border-dashed">
        <div className="relative p-8 bg-blue-50/30 rounded-3xl border-2 border-blue-200 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%">
               <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="blue" strokeWidth="0.5"/>
               </pattern>
               <rect width="100%" height="100%" fill="url(#grid)" />
             </svg>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-md">
              <h4 className="text-3xl font-black mb-4 uppercase tracking-tighter">Blueprint: The Infrastructure</h4>
              <p className="text-sm italic">
                How we keep the lights on. Every story and coin is synced across the cloud. 
                Yes, even the trotro models.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="relative">
                <Doodle type="cloud" className="w-32 h-32" animate />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-xs">AWS</span>
              </div>
              <div className="text-center">
                <p className="text-xs bg-white px-2 py-1 rounded-full border border-purple-200 shadow-sm">
                  Samuel's Home ☁️
                </p>
                <p className="text-[10px] opacity-60 mt-1">Status: Operational (and fluffy)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
