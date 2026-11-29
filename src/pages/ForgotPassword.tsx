import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { requestPasswordReset } from '../services/authService';
import type { ApiException } from '../services/api';
import { inputClass, primaryButtonClass } from '../utils/styles';
import ErrorMessage from '../components/common/ErrorMessage';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const request = useMutation<string, ApiException, string>({ mutationFn: requestPasswordReset });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    request.mutate(email.trim());
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E17] px-4">
      <div className="max-w-md w-full bg-[#1A1A1A] rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-2">Forgot your password?</h2>
        <p className="text-gray-400 text-center mb-6">Enter your email and we'll send you a reset link.</p>
        {request.isSuccess ? (
          <ErrorMessage variant="success" message={request.data} />
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <input
              type="email"
              required
              className={`${inputClass} w-full`}
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
            />
            {request.isError && <ErrorMessage message={request.error.message} />}
            <button type="submit" disabled={request.isPending} className={`${primaryButtonClass} w-full py-3`}>
              {request.isPending ? 'Sending...' : 'Send reset link'}
            </button>
          </form>
        )}
        <p className="text-center text-gray-400 mt-6">
          <Link to="/login" className="text-[#FF3A2F] hover:underline">Back to login</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
