import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { resetPassword } from '../services/authService';
import type { ApiException } from '../services/api';
import { inputClass, primaryButtonClass } from '../utils/styles';
import ErrorMessage from '../components/common/ErrorMessage';

const MIN_LENGTH = 8;

const ResetPassword = () => {
  const token = useSearchParams()[0].get('token') ?? '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [localError, setLocalError] = useState('');
  const reset = useMutation<string, ApiException, { token: string; password: string }>({
    mutationFn: ({ token, password }) => resetPassword(token, password),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < MIN_LENGTH) return setLocalError(`Password must be at least ${MIN_LENGTH} characters.`);
    if (password !== confirm) return setLocalError("Passwords don't match.");
    setLocalError('');
    reset.mutate({ token, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0E17] px-4">
      <div className="max-w-md w-full bg-[#1A1A1A] rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Choose a new password</h2>
        {!token ? (
          <ErrorMessage message="This reset link is missing its token. Request a new one." />
        ) : reset.isSuccess ? (
          <div className="space-y-4">
            <ErrorMessage variant="success" message={reset.data} />
            <Link to="/login" className={`${primaryButtonClass} block text-center py-3`}>Log in</Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <input
              type="password"
              className={`${inputClass} w-full`}
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="New password"
              required
            />
            <input
              type="password"
              className={`${inputClass} w-full`}
              placeholder="Confirm new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-label="Confirm new password"
              required
            />
            {(localError || reset.isError) && <ErrorMessage message={localError || reset.error?.message || ''} />}
            <button type="submit" disabled={reset.isPending} className={`${primaryButtonClass} w-full py-3`}>
              {reset.isPending ? 'Saving...' : 'Set new password'}
            </button>
          </form>
        )}
        <p className="text-center text-gray-400 mt-6">
          <Link to="/forgot-password" className="text-[#FF3A2F] hover:underline">Request a new link</Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
