import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';

const Register: React.FC = () => {
const [username, setUsername] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [currentSlide, setCurrentSlide] = useState(0);
const navigate = useNavigate();

const { mutate: register, isPending, isError, error } = useRegister({
  onAutoLoginSuccess: () => {
    // Auto-login successful, redirect to dashboard
    setTimeout(() => {
      navigate('/dashboard');
    }, 1000);
  },
  onAutoLoginError: (error) => {
    // Auto-login failed, redirect to login page
    console.error('Auto-login failed:', error);
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  },
});

// Carousel data with images and driver names
const carouselData = [
{
  image: "/images/sweden-1.jpeg",
  drivers: [
    { code: "S. OGIER", category: "DRIVER" },
    { code: "T. NEUVILLE", category: "DRIVER" },
    { code: "K. ROVANPERÄ", category: "DRIVER" },
    { code: "O. TÄNAK", category: "DRIVER" }
  ]
},
{
  image: "/images/monte.jpeg",
  drivers: [
    { code: "E. EVANS", category: "DRIVER" },
    { code: "D. SORDO", category: "DRIVER" },
    { code: "T. KATSUTA", category: "DRIVER" },
    { code: "A. FOURMAUX", category: "DRIVER" }
  ]
},
{
  image: "/images/safari.jpeg",
  drivers: [
    { code: "S. LOEB", category: "DRIVER" },
    { code: "G. GREENSMITH", category: "DRIVER" },
    { code: "A. MIKKELSEN", category: "DRIVER" },
    { code: "O. SOLBERG", category: "DRIVER" }
  ]
},
{
  image: "/images/monte.jpeg",
  drivers: [
    { code: "C. BREEN", category: "DRIVER" },
    { code: "E. LAPPI", category: "DRIVER" },
    { code: "J. LATVALA", category: "DRIVER" },
    { code: "K. MEEKE", category: "DRIVER" }
  ]
}
];

// Auto-advance carousel
useEffect(() => {
const interval = setInterval(() => {
  setCurrentSlide((prev) => (prev + 1) % carouselData.length);
}, 5000);

return () => clearInterval(interval);
}, [carouselData.length]);

// Manual carousel navigation
const goToSlide = (index: number) => {
setCurrentSlide(index);
};

return (
<div className="min-h-screen flex flex-col md:flex-row">
  {/* Left Section - Login Form */}
  <div className="w-full md:w-1/2 bg-[#0A0E17] p-8 md:p-16 flex flex-col justify-center">
    <div className="max-w-md mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Join WRC Fantasy</h1>
      
      <form onSubmit={(e) => {
        e.preventDefault();
        register({ username, email, password });
      }}>
        <div className="mb-6">
          <label htmlFor="username" className="block text-gray-300 mb-2">Username</label>
          <input 
            type="text" 
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
            placeholder="Choose a username"
            required
            disabled={isPending}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="email" className="block text-gray-300 mb-2">Email Address</label>
          <input 
            type="email" 
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
            placeholder="Enter your email"
            required
            disabled={isPending}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block text-gray-300 mb-2">Password</label>
          <input 
            type="password" 
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
            placeholder="Enter your password"
            required
            minLength={6}
            disabled={isPending}
          />
        </div>

        {isError && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-md text-red-200">
            {error?.message || 'Registration failed'}
          </div>
        )}
        
        <button 
          type="submit"
          disabled={isPending}
          className="w-full bg-[#FF3A2F] text-white py-3 rounded-md font-medium hover:bg-[#E02A20] transition-colors mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Creating account & signing you in...' : 'Create Account'}
        </button>
      </form>
      
      <div className="mt-8 text-center text-gray-400">
        Already have an account? <Link to="/login" className="text-[#FF3A2F] hover:underline">Sign in</Link>
      </div>
    </div>
  </div>
  
  {/* Right Section - Promotional Content with Carousel */}
  <div className="w-full md:w-1/2 bg-gradient-to-br from-[#0A0E17] to-[#1E2A4A] p-8 md:p-16 flex flex-col justify-center relative overflow-hidden">
    {/* Red paint splatter effect */}
    <div className="absolute top-0 right-0 w-full h-full z-0 bg-contain bg-no-repeat bg-right opacity-20" 
         style={{ backgroundImage: 'url(/images/red-splatter.png)' }}>
    </div>
    
    <div className="max-w-md mx-auto z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
        Master the Rally Challenge
      </h2>
      
      <div className="bg-[#1A1A1A]/70 p-4 rounded-lg shadow-lg mb-8 backdrop-blur-sm border border-gray-800">
        {/* Carousel Image */}
        <div className="relative h-48 md:h-64 overflow-hidden rounded-md mb-4">
          {carouselData.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                src={slide.image} 
                alt={`Rally slide ${index + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        
        {/* Driver names that change with carousel */}
        <div className="flex justify-between">
          {carouselData[currentSlide].drivers.map((driver, index) => (
            <div key={index} className="text-center">
              <p className="text-xs text-gray-400">{driver.category}</p>
              <p className="text-sm font-bold text-white">{driver.code}</p>
            </div>
          ))}
        </div>
      </div>
      
      <p className="text-gray-300 text-center mb-8">
        Be part of the world's most exciting rally fantasy game with WRC Fantasy
      </p>
      
      {/* Updated interactive carousel dots with improved active state */}
<div className="flex justify-center space-x-2">
  {carouselData.map((_, index) => (
    <span
      key={index}
      onClick={() => goToSlide(index)}
      className={`rounded-full transition-all duration-300 ${
        index === currentSlide ? "w-5 h-2" : "w-2 h-2"
      }`}
      style={{
        backgroundColor:
          index === currentSlide
            ? "var(--color-primary)"
            : "rgba(255,255,255,0.3)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.backgroundColor = "var(--color-primary-hover)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.backgroundColor =
          index === currentSlide
            ? "var(--color-primary)"
            : "rgba(255,255,255,0.3)")
      }
      aria-label={`Go to slide ${index + 1}`}
      aria-current={index === currentSlide ? "true" : "false"}
    />
  ))}
</div>

    </div>
    
    {/* Rally car silhouette at the bottom */}
    <div className="absolute bottom-0 right-0 w-full h-48 bg-contain bg-no-repeat bg-right-bottom z-0 opacity-30"
         style={{ backgroundImage: 'url(/images/katsuta.jpeg)' }}>
    </div>
  </div>
</div>
);
};

export default Register;