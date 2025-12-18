
import React from 'react';
import { Doodle } from '../components/Doodle';
import { HanddrawnBox } from '../components/HanddrawnBox';

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-10 relative">
      {/* Header Visuals */}
      <div className="absolute top-0 right-0 -mr-4 md:-mr-10 opacity-60">
        <Doodle type="coffee_stain" className="w-40 h-40" />
      </div>

      <div className="mb-12">
        <div className="flex items-center gap-6 mb-4">
           <div className="w-24 h-24 border-2 border-purple-800 rounded-full p-2 bg-white rotate-3">
              <Doodle type="awo" className="w-full h-full" /> {/* Placeholder for Violette sketch */}
           </div>
           <div>
              <h1 className="text-4xl md:text-5xl hand-drawn-bold font-black text-purple-900">
                FROM THE DESK OF VIOLETTE
              </h1>
              <p className="text-lg italic opacity-70">(CHIEF MOM & CEO)</p>
           </div>
        </div>
        <hr className="border-t-2 border-purple-200 border-dashed" />
      </div>

      <div className="space-y-16 text-xl leading-relaxed text-purple-900/90">
        {/* Entry 1 */}
        <section className="relative">
          <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest text-purple-600">ENTRY 1: THE "APPLE" PROBLEM</h2>
          <div className="space-y-4">
            <p>Okay, here is the thing. I have spent over 10 years working with kids, and I noticed something weird. Really weird.</p>
            <p>We live in Accra. It is hot. We have sunshine. We have plantain. But when I opened educational books for our kids, what did I see?</p>
            <div className="flex flex-wrap gap-4 py-4 text-3xl font-bold">
              <span className="bg-blue-100 px-2 rounded">Snow? ❄️</span>
              <span className="bg-red-100 px-2 rounded">Apples? 🍎</span>
              <span className="italic">People who don’t look like us?</span>
            </div>
            
            <div className="bg-white/50 p-6 border-2 border-dashed border-purple-200 rounded-xl my-6 flex flex-col md:flex-row items-center gap-8">
               <div className="text-center">
                  <Doodle type="gear" className="w-20 h-20" animate />
                  <p className="text-xs mt-2 font-mono">DOES NOT COMPUTE</p>
               </div>
               <p className="text-base italic">
                 It didn't make sense. A child in Accra shouldn’t have to read about snow just to learn how to count! When kids don’t see themselves in the books, they think education belongs to someone else.
               </p>
            </div>
            
            <p>So, I decided to fix it. I started Purple Pennytech.</p>
          </div>
        </section>

        {/* Entry 2 */}
        <section>
          <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest text-purple-600">ENTRY 2: THE MASTER PLAN</h2>
          <p className="mb-6">We are on a mission (a very bold one). We are building tools that are ready for the future but deeply rooted in our culture.</p>
          <p className="mb-4">We don't do boring. We do:</p>
          
          <ul className="space-y-6 list-none">
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full border border-purple-400 flex items-center justify-center shrink-0">1</div>
              <div>
                <strong>Stories:</strong> Like Awo the Little Engineer, where a girl who looks like us solves problems with science (not magic).
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full border border-purple-400 flex items-center justify-center shrink-0">2</div>
              <div>
                <strong>Food Games:</strong> Smart Spoon actually makes kids want to eat their veggies. Yes, really.
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full border border-purple-400 flex items-center justify-center shrink-0">3</div>
              <div>
                <strong>Money Skills:</strong> Because waiting until you are an adult to learn about saving is... well, a bad idea.
              </div>
            </li>
          </ul>

          <div className="my-10 p-8 border-4 border-double border-purple-800 rounded-3xl bg-white shadow-xl flex flex-col md:flex-row items-center justify-center gap-10">
            <div className="flex items-center gap-4">
               <Doodle type="awo" className="w-24 h-24" />
               <Doodle type="wrench" className="w-16 h-16" animate />
            </div>
            <div className="text-4xl">🤝</div>
            <Doodle type="broccoli" className="w-24 h-24" />
          </div>
        </section>

        {/* Entry 3 */}
        <section>
          <h2 className="text-2xl font-bold mb-4 uppercase tracking-widest text-purple-600">ENTRY 3: THE SQUAD (MY TEAM)</h2>
          <p className="mb-8">I can't do this alone. I have a crew.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <TeamCard name="Charles" role="The Tech Wizard" desc="He builds the apps. Makes sure tech serves the story." icon="⚙️" />
             <TeamCard name="Samuel" role="The Cloud Guy" desc="Keeps servers running on AWS. Lives in the cloud." icon="☁️" />
             <TeamCard name="Edwin" role="The Hype Man" desc="Talks to parents. If you heard about us, it's his fault." icon="📣" />
             <TeamCard name="Violette" role="Chief Mom" desc="I write the stories and make sure we never forget why." icon="✍️" />
          </div>
        </section>

        <section className="text-center pt-10">
          <p className="text-3xl hand-drawn-bold mb-8 font-black">Want to come along for the ride?</p>
          <HanddrawnBox type="button" className="text-2xl px-12 py-6 bg-purple-100 hover:bg-purple-200">
             JOIN THE CLUB
          </HanddrawnBox>
        </section>
      </div>
    </div>
  );
};

const TeamCard: React.FC<{ name: string; role: string; desc: string; icon: string }> = ({ name, role, desc, icon }) => (
  <div className="p-6 border-2 border-purple-200 rounded-2xl bg-white/40 hover:bg-white/80 transition-all hover:-translate-y-1">
    <div className="text-3xl mb-2">{icon}</div>
    <h4 className="text-xl font-bold">{name}</h4>
    <p className="text-sm font-bold text-purple-600 mb-2 uppercase tracking-tight">{role}</p>
    <p className="text-sm italic">{desc}</p>
  </div>
);

export default About;
