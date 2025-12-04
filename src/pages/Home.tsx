// src/pages/Home.tsx
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeatureCards from '../components/home/FeatureCards';

const Home: React.FC = () => {
return (
  <div className="w-full">
    <HeroSection 
      title="Register to Play WRC Fantasy"
      description="With thousands of rally fans worldwide, WRC Fantasy is the ultimate rally championship fantasy game. It's FREE to play and you can win great prizes!"
      ctaButtons={[
        { text: "Log in", link: "/login", variant: "outline" },
        { text: "Register now", link: "/register", variant: "primary" }
      ]}
    />
    
    <div className="bg-[#1A1A1A] py-8">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Time until next rally</h2>
        <div className="flex justify-center space-x-4 text-5xl font-bold">
          <div className="flex flex-col items-center">
            <span>05</span>
            <span className="text-sm text-gray-400">D</span>
          </div>
          <div className="flex flex-col items-center">
            <span>05</span>
            <span className="text-sm text-gray-400">H</span>
          </div>
          <div className="flex flex-col items-center">
            <span>21</span>
            <span className="text-sm text-gray-400">M</span>
          </div>
          <div className="flex flex-col items-center">
            <span>03</span>
            <span className="text-sm text-gray-400">S</span>
          </div>
        </div>
      </div>
    </div>
    
    <FeatureCards 
      features={[
        {
          title: "Pick Your Team",
          description: "Use your budget of €100m to pick a team of 5 drivers from the WRC Championship.",
          image: "/images/team-selection.png",
          link: "/pick-team"
        },
        {
          title: "Create and Join Leagues",
          description: "Play against friends and family, colleagues or the rally community in invitational leagues.",
          image: "/images/tanak.jpeg",
          link: "/leagues"
        },
        {
          title: "Compete Against Friends",
          description: "Play against friends and family, colleagues or the rally community in invitational leagues.",
          image: "/images/sweden.jpeg",
          link: "/compete"
        }
      ]}
    />
  </div>
);
};

export default Home;