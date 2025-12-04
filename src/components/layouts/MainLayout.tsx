import React from 'react';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';

interface MainLayoutProps {
children: React.ReactNode;
}

const MainLayout = ({ children } : MainLayoutProps) => {
return (
  <div className="min-h-screen flex flex-col bg-[#1A1A1A] text-white">
    <Navbar />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);
};

export default MainLayout;