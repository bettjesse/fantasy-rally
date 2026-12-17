import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';
import AuthShowcase from '../components/auth/AuthShowcase';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const { mutate: login, isPending, isError, error } = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, password }, {
      onSuccess: () => {
        navigate(redirectTo, { replace: true });
      }
    });
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex bg-[#0A0E17]">
      <div className="w-full md:w-1/2 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-[#1A1A1A] rounded-lg shadow-xl p-8 border border-gray-800">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Login to WRC Fantasy</h2>
        
        {isError && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-500 text-red-200 rounded">
            {error?.message || 'Login failed'}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-gray-300 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isPending}
              className="w-full bg-[#0A0E17] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-300 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isPending}
              className="w-full bg-[#0A0E17] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#FF3A2F]"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#FF3A2F] text-white py-3 rounded-md font-semibold hover:bg-[#E6342A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400">
          <Link to="/forgot-password" className="block text-[#FF3A2F] hover:underline mb-2">Forgot password?</Link>
          Don't have an account?{' '}
          <Link to="/register" className="text-[#FF3A2F] hover:text-[#E6342A] font-medium">
            Register here
          </Link>
        </p>
      </div>
      </div>
      <AuthShowcase
        image="/images/safari.jpeg"
        title="Back on the stages"
        text="Your team, your league and the next round are waiting. Log in and get to the start line."
      />
    </div>
  );
};

export default Login;
