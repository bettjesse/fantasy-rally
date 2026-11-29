import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { logout as logoutAction } from '../../store/slices/authSlice';
import { logoutUser } from '../../services/authService';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors ${isActive ? 'text-[#FF3A2F] font-medium' : 'text-white hover:text-gray-300'}`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const links = [
    ...(isAuthenticated
      ? [
          { name: 'Play', path: '/dashboard' },
          { name: 'My Teams', path: '/my-teams' },
        ]
      : []),
    { name: 'Standings', path: '/standings' },
    ...(isAuthenticated ? [{ name: 'Leagues', path: '/leagues' }] : []),
    { name: 'Rules', path: '/rules' },
    ...(user?.is_admin ? [{ name: 'Admin', path: '/admin' }] : []),
  ];

  const handleLogout = async () => {
    setIsMenuOpen(false);
    await logoutUser();
    dispatch(logoutAction());
    navigate('/');
  };

  const authControls = isAuthenticated ? (
    <>
      <span className="text-gray-300">Hi, {user?.username}</span>
      <button type="button" onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
        Logout
      </button>
    </>
  ) : (
    <>
      <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-gray-300">
        Login
      </Link>
      <Link
        to="/register"
        onClick={() => setIsMenuOpen(false)}
        className="bg-[#FF3A2F] text-white px-4 py-2 rounded hover:bg-[#E02A20]"
      >
        Register
      </Link>
    </>
  );

  return (
    <nav className="bg-[#222222] shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-white text-xl font-extrabold tracking-tight">
            WRC <span className="text-[#FF3A2F]">Fantasy</span>
          </Link>

          <div className="hidden md:flex space-x-6 items-center">
            {links.map((l) => (
              <NavLink key={l.path} to={l.path} className={linkClass}>
                {l.name}
              </NavLink>
            ))}
            {authControls}
          </div>

          <button
            type="button"
            className="md:hidden text-white"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            {links.map((l) => (
              <NavLink key={l.path} to={l.path} className={linkClass} onClick={() => setIsMenuOpen(false)}>
                {l.name}
              </NavLink>
            ))}
            <div className="flex items-center gap-4 pt-2 border-t border-gray-700">{authControls}</div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
