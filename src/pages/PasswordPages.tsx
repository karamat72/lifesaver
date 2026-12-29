import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { useAppContext } from '../context/AppContext';

export const ForgotPasswordPage: React.FC = () => {
  const { addToast } = useAppContext();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
    addToast('Reset link simulated', 'info', 'No real email was dispatched in demo mode.');
  };

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email address to simulate sending a password reset link."
    >
      {sent ? (
        <div className="text-center py-2 space-y-4">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <p className="text-sm text-navy-900 font-semibold">Reset instructions simulated</p>
          <p className="text-xs text-slate-600 leading-relaxed">
            For <strong>{email}</strong>, proceed directly to the Reset Password screen to complete
            the demonstration flow.
          </p>
          <Link
            to="/reset-password"
            className="inline-flex items-center justify-center w-full py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-medical-600 transition-colors"
          >
            Continue to Reset Password
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">
              Registered Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@lifesaver.demo"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
          >
            Send Reset Link
          </button>
          <p className="text-center text-xs text-slate-600 pt-2">
            Remembered your password?{' '}
            <Link to="/login" className="font-semibold text-medical-600">
              Back to Sign In
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
};

export const ResetPasswordPage: React.FC = () => {
  const { addToast } = useAppContext();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    setDone(true);
    addToast('Password updated (demo)', 'success');
  };

  return (
    <AuthShell
      title="Reset Password"
      subtitle="Choose a new password for your simulated frontend account."
    >
      {done ? (
        <div className="text-center py-2 space-y-4">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <p className="text-sm font-semibold text-navy-900">Password reset simulated</p>
          <p className="text-xs text-slate-600">
            You can now return to the sign-in screen and access your demo dashboard.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center justify-center w-full py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700"
          >
            Return to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
              {error}
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">New Password</label>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500"
              >
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">
              Confirm New Password
            </label>
            <input
              type={show ? 'text' : 'password'}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700"
          >
            Update Password
          </button>
        </form>
      )}
    </AuthShell>
  );
};
