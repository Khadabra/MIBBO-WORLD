import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WorldSection } from './components/WorldSection';
import { RuleSection } from './components/RuleSection';
import { MibboLog } from './components/MibboLog';
import { MibboMoments } from './components/MibboMoments';
import { MibboWorldSection } from './components/MibboWorldSection';
import { JoinMibboSection } from './components/JoinMibboSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f4] text-[#1a221d]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <WorldSection />
        <RuleSection />
        <MibboLog />
        <MibboMoments />
        <MibboWorldSection />
        <JoinMibboSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
