
import React, { useState } from 'react';
import { HanddrawnBox } from '../components/HanddrawnBox';
import { Doodle } from '../components/Doodle';

type Accessory = 'goggles' | 'wrench' | 'kente' | 'labcoat' | 'cap' | 'glasses';

const FutureMaker: React.FC = () => {
  const [name, setName] = useState('New Engineer');
  const [selectedAccessories, setSelectedAccessories] = useState<Accessory[]>([]);
  const [saved, setSaved] = useState(false);

  const toggleAccessory = (acc: Accessory) => {
    setSelectedAccessories(prev => 
      prev.includes(acc) ? prev.filter(a => a !== acc) : [...prev, acc]
    );
  };

  const handlePrint = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto py-10">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black hand-drawn-bold text-purple-900 mb-2">THE FUTURE MAKER</h1>
        <p className="text-lg italic text-purple-700">Design your engineer profile. Grab your gear!</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Toolbox */}
        <div className="w-full md:w-1/3 bg-white/60 p-6 rounded-3xl border-2 border-purple-300 border-dashed">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="text-2xl">🎒</span> AWO'S TOOLBOX
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <ToolItem 
              active={selectedAccessories.includes('goggles')} 
              onClick={() => toggleAccessory('goggles')}
              label="Goggles"
              emoji="🥽"
            />
            <ToolItem 
              active={selectedAccessories.includes('wrench')} 
              onClick={() => toggleAccessory('wrench')}
              label="Wrench"
              emoji="🔧"
            />
            <ToolItem 
              active={selectedAccessories.includes('kente')} 
              onClick={() => toggleAccessory('kente')}
              label="Kente Sash"
              emoji="🧣"
            />
            <ToolItem 
              active={selectedAccessories.includes('labcoat')} 
              onClick={() => toggleAccessory('labcoat')}
              label="Lab Coat"
              emoji="🥼"
            />
            <ToolItem 
              active={selectedAccessories.includes('cap')} 
              onClick={() => toggleAccessory('cap')}
              label="Maker Cap"
              emoji="🧢"
            />
            <ToolItem 
              active={selectedAccessories.includes('glasses')} 
              onClick={() => toggleAccessory('glasses')}
              label="Smart Lens"
              emoji="👓"
            />
          </div>

          <div className="mt-8">
            <label className="block text-sm font-bold mb-2">ENGINEER NAME:</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-white border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-500 hand-drawn"
              placeholder="Enter your name..."
            />
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-grow flex flex-col items-center">
          <div className="relative w-80 h-[450px] bg-white border-4 border-purple-900 p-8 shadow-2xl rounded-sm transform -rotate-1">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2 bg-purple-900/10 rounded-full"></div>
            
            <div className="mt-4 text-center">
               <div className="relative w-48 h-64 mx-auto mb-6">
                 {/* Stick figure base */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <svg viewBox="0 0 100 150" className="w-full h-full" stroke="currentColor" fill="none" strokeWidth="2">
                       <circle cx="50" cy="30" r="20" />
                       <path d="M50 50 L50 100 L30 140 M50 100 L70 140 M50 70 L20 60 M50 70 L80 60" />
                    </svg>
                 </div>

                 {/* Layers of accessories */}
                 {selectedAccessories.includes('labcoat') && (
                   <div className="absolute inset-0 text-purple-300">
                     <svg viewBox="0 0 100 150" className="w-full h-full" fill="currentColor">
                       <path d="M30 50 L70 50 L75 110 L25 110 Z" opacity="0.4" />
                     </svg>
                   </div>
                 )}
                 {selectedAccessories.includes('kente') && (
                   <div className="absolute top-[60px] left-1/2 -translate-x-1/2 w-32 h-4 bg-yellow-400/80 border border-red-500 rounded-sm"></div>
                 )}
                 <Doodle type="awo" className="absolute inset-0 w-full h-full" />
                 
                 {selectedAccessories.includes('goggles') && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-12 h-4 bg-purple-500/20 border-2 border-purple-900 rounded-full"></div>
                 )}
                 {selectedAccessories.includes('wrench') && (
                    <div className="absolute bottom-10 right-0">
                      <Doodle type="wrench" className="w-12 h-12" animate />
                    </div>
                 )}
               </div>

               <div className="space-y-1">
                 <h3 className="text-2xl font-black uppercase tracking-tighter text-purple-900">{name}</h3>
                 <p className="text-xs font-bold text-purple-500">OFFICIAL FUTURE ENGINEER</p>
               </div>

               <div className="mt-6 pt-4 border-t border-dashed border-purple-200 flex justify-between items-center text-[10px] opacity-60 font-mono">
                 <span>ID: {Math.floor(Math.random() * 1000000)}</span>
                 <span>ACCRA HUB 01</span>
               </div>
            </div>
            
            {/* Stamp */}
            <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border-2 border-red-500/40 flex items-center justify-center -rotate-12 opacity-50">
               <span className="text-[8px] font-bold text-red-500/60 leading-tight">CERTIFIED<br/>PENNYTECH</span>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <HanddrawnBox type="button" onClick={handlePrint} className="bg-purple-800 text-white">
              {saved ? 'ID CARD PRINTED! 🖨️' : 'PRINT ID CARD'}
            </HanddrawnBox>
            <button 
              onClick={() => setSelectedAccessories([])}
              className="px-6 py-2 text-sm underline opacity-60 hover:opacity-100"
            >
              Reset Maker
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToolItem: React.FC<{ active: boolean; onClick: () => void; label: string; emoji: string }> = ({ active, onClick, label, emoji }) => (
  <button 
    onClick={onClick}
    className={`p-3 border-2 rounded-xl transition-all flex flex-col items-center gap-1 ${
      active 
        ? 'border-purple-800 bg-purple-100 scale-105 shadow-md' 
        : 'border-purple-200 bg-white hover:border-purple-400'
    }`}
  >
    <span className="text-2xl">{emoji}</span>
    <span className="text-[10px] font-bold uppercase">{label}</span>
  </button>
);

export default FutureMaker;
