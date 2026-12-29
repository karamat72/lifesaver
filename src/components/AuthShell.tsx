import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { Logo } from '../components/Logo';
import { SafeImage } from '../components/SafeImage';
import { MEDIA_ASSETS } from '../styles/tokens';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const AuthShell: React.FC<AuthShellProps> = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-slate-50 grid grid-cols-1 lg:grid-cols-12">
      {/* Visual Side Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-navy-950 text-white flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA_ASSETS.heroDonation}
            alt="Voluntary blood donation clinic"
            className="w-full h-full object-cover opacity-30"
            fallbackTitle="LIFESAVER"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/50" />
        </div>

        <div className="relative z-10">
          <Link to="/">
            <Logo inverted />
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <p className="text-sm font-medium text-red-300">
            A Small Act of Kindness Can Save a Life.
          </p>
          <h2 className="text-3xl font-bold leading-tight">
            Manage donor profiles, blood requests, and community support in one place.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            This portal uses simulated client-side authentication stored in your browser so
            evaluators can safely test User and Admin workflows without exposing real credentials.
          </p>
        </div>
      </div>

      {/* Form Panel */}
      <div className="lg:col-span-7 flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="lg:hidden mb-8">
            <Link to="/">
              <Logo />
            </Link>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-600">{subtitle}</p>

          <div className="mt-5 mb-6 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 flex items-start gap-2.5 text-xs text-blue-950">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-navy-700" />
            <span>
              <strong>Simulated Authentication:</strong> Demo sessions are stored locally in{' '}
              <code>localStorage</code> and are clearly separated from production backend security.
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">{children}</div>
        </div>
      </div>
    </div>
  );
};
