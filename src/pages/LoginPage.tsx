import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { useAppContext } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const { login, loginAsDemo } = useAppContext();
  const navigate = useNavigate();

  const [email, setEmail] = useState('user@lifesaver.demo');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.');
      return;
    }
    setError('');
    navigate(res.user?.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <AuthShell
      title="Sign in to LIFESAVER"
      subtitle="Access your donor profile, blood requests, notifications, or demo admin console."
    >
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="block text-xs font-semibold text-navy-900 mb-1.5">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
            placeholder="you@example.org"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="block text-xs font-semibold text-navy-900">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-medical-600 hover:text-medical-700"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
              placeholder="Enter password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-navy-900"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
        >
          Sign In
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-100">
        <p className="text-xs font-semibold text-slate-500 mb-3">Quick Demo Access</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              loginAsDemo('user');
              navigate('/dashboard');
            }}
            className="py-2 px-3 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
          >
            Enter User Dashboard
          </button>
          <button
            type="button"
            onClick={() => {
              loginAsDemo('admin');
              navigate('/admin');
            }}
            className="py-2 px-3 rounded-lg border border-navy-900 text-xs font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition-colors"
          >
            Enter Admin Demo
          </button>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-slate-600">
        Don&rsquo;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-medical-600 hover:text-medical-700">
          Create one
        </Link>
      </p>
    </AuthShell>
  );
};
