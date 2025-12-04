import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { logout as logoutAction } from '../../store/slices/authSlice';

const Navbar: React.FC = () => {
const [isMenuOpen, setIsMenuOpen] = useState(false);
const location = useLocation();
const navigate = useNavigate();
const { isAuthenticated, user } = useAppSelector((state) => state.auth);
const dispatch = useAppDispatch();

// Debug logging
console.log('Navbar render - isAuthenticated:', isAuthenticated, 'user:', user);

const handleLogout = () => {
  dispatch(logoutAction());
  navigate('/');
};

const isActive = (path: string) => {
  return location.pathname === path;
};

const navLinks = [
  { name: 'News', path: '/news' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Results & Standings', path: '/results' },
  { name: 'Teams & Drivers', path: '/teams' },
  { name: 'Live Timing', path: '/live' },
  { name: 'Game', path: '/game' },
  { name: 'Shop', path: '/shop' },
];

return (
  <nav className="bg-[#222222] shadow-lg">
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center py-4">
        <Link to="/" className="flex items-center">
          <img src="/assets/images/wrc-logo.png" alt="WRC Fantasy" className="h-10" />
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`text-white hover:text-gray-300 transition-colors ${
                isActive(link.path) ? 'font-medium' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {isAuthenticated ? (
            <>
              <Link 
                to="/dashboard" 
                className="text-white hover:text-gray-300 transition-colors"
              >
                Dashboard
              </Link>
              <Link 
                to="/my-teams" 
                className="text-white hover:text-gray-300 transition-colors"
              >
                My Teams
              </Link>
              <div className="flex items-center space-x-4">
                <span className="text-gray-300">Hi, {user?.username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-white hover:text-gray-300 transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="bg-[#FF5C35] text-white px-4 py-1 rounded hover:bg-[#E04A25] transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden py-4 border-t border-gray-700">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-white hover:text-gray-300 px-4 py-2 rounded ${
                  isActive(link.path) ? 'bg-gray-800 font-medium' : ''
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-white hover:text-gray-300 px-4 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/my-teams" 
                  className="text-white hover:text-gray-300 px-4 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Teams
                </Link>
                <div className="px-4 py-2 text-gray-300">Hi, {user?.username}</div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded mx-4 hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-white hover:text-gray-300 px-4 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-[#FF5C35] text-white px-4 py-2 rounded mx-4 text-center hover:bg-[#E04A25]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  </nav>
);
};

export default Navbar;