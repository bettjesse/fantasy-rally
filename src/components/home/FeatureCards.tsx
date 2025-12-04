import React from 'react';
import { Link } from 'react-router-dom';

interface Feature {
title: string;
description: string;
image: string;
link: string;
}

interface FeatureCardsProps {
features: Feature[];
}

const FeatureCards = ({ features }: FeatureCardsProps) => {
return (
  <div className="container mx-auto px-4 py-16">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <div 
          key={index} 
          className="bg-[#222222] rounded-xl overflow-hidden shadow-xl transform transition-transform hover:scale-105"
        >
          <div className="p-6">
            <img 
              src={feature.image} 
              alt={feature.title} 
              className="w-full h-48 object-cover rounded-lg mb-6"
            />
            <h2 className="text-2xl font-bold mb-4 text-white">{feature.title}</h2>
            <p className="text-gray-300 mb-6">{feature.description}</p>
            <Link 
              to={feature.link} 
              className="inline-flex items-center text-[#FF5C35] font-medium hover:underline"
            >
              Learn more 
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};

export default FeatureCards;