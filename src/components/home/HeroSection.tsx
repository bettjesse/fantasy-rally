import { Link } from 'react-router-dom';
import SoundButton from '../common/SoundButton';

interface CtaButton {
text: string;
link: string;
variant: 'primary' | 'outline';
}

interface HeroSectionProps {
title: string;
description: string;
ctaButtons: CtaButton[];
}

const HeroSection = ({ title, description, ctaButtons }: HeroSectionProps) => {
return (
  <div className="relative w-full bg-[#0A0E17] overflow-hidden">
    {/* Red glow behind the hero */}
    <div className="absolute -top-40 -right-40 w-[40rem] h-[40rem] rounded-full bg-[#FF3A2F]/15 blur-3xl z-0" />
    <div className="hidden lg:block absolute inset-y-0 right-0 w-3/5 z-10">
      <img
        src="/images/wrc-banner.jpeg"
        alt="WRC Rally Car"
        className="w-full h-full object-cover object-[35%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E17] from-5% via-[#0A0E17]/40 to-transparent" />
    </div>
    
    <div className="container mx-auto px-4 py-16 md:py-24 relative z-20">
      <div className="flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 mb-10 lg:mb-0 z-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
            {title}
          </h1>
          <p className="text-lg mb-8 text-gray-300 max-w-lg">
            {description}
          </p>
          
          <div className="flex space-x-4">
            {ctaButtons.map((button, index) => (
              <Link 
                key={index}
                to={button.link} 
                className={`px-8 py-3 font-medium transition-colors duration-200 ${
                  button.variant === 'primary' 
                    ? 'bg-[#FF3A2F] text-white hover:bg-[#E02A20] flex items-center' 
                    : 'border-2 border-white text-white hover:bg-white/10'
                }`}
              >
                {button.text}
                {button.variant === 'primary' && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                )}
              </Link>
            ))}
          </div>
          <SoundButton src="/sounds/stage.mp3" label="Hear the stage" volume={0.6} className="mt-6" />
        </div>
        
        <div className="lg:hidden">
          <img 
            src="/images/wrc-banner.jpeg" 
            alt="WRC Rally Car" 
            className="w-full h-56 object-cover object-[40%_center] rounded-lg"
          />
        </div>
      </div>
    </div>
  </div>
);
};

export default HeroSection;