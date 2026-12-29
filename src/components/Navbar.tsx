import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, PhoneCall, X } from 'lucide-react';
import { Logo } from './Logo';
import { useAppContext } from '../context/AppContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Find Blood', to: '/find-blood' },
  { label: 'Donate Blood', to: '/become-donor' },
  { label: 'Health Help', to: '/healthcare-assistance' },
  { label: 'Hospitals', to: '/hospitals' },
  { label: 'Contact', to: '/#contact' },
];

export const Navbar: React.FC = () => {
  const { currentUser } = useAppContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardTarget = currentUser?.role === 'admin' ? '/admin' : '/dashboard';
  const dashboardLabel = currentUser?.role === 'admin' ? 'Admin Console' : 'Dashboard';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0 focus-visible:rounded">
          <Logo />
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((item) =>
            item.to.startsWith('/#') ? (
              <a
                key={item.to}
                href={item.to}
                className="text-sm font-medium text-slate-600 hover:text-navy-900 whitespace-nowrap shrink-0 transition-colors py-1"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors relative py-1 ${
                    isActive
                      ? 'text-medical-600 after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-0.5 after:bg-medical-600'
                      : 'text-slate-600 hover:text-navy-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-2 pr-3 border-r border-slate-200">
            <PhoneCall className="w-4 h-4 text-navy-900 shrink-0" strokeWidth={1.75} />
            <div className="leading-tight">
              <p className="text-[11px] text-slate-500 whitespace-nowrap">Demo Helpline</p>
              <p className="text-xs font-bold font-mono text-navy-900 whitespace-nowrap tabular-nums">
                0800 123 4567
              </p>
            </div>
          </div>

          {currentUser ? (
            <Link
              to={dashboardTarget}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-medical-600 hover:bg-medical-700 transition-colors whitespace-nowrap shrink-0"
            >
              {dashboardLabel}
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-navy-900 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-lg text-sm font-semibold text-white bg-medical-600 hover:bg-medical-700 transition-colors whitespace-nowrap shrink-0"
              >
                Register Now
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-navy-900 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'bg-red-50 text-medical-700' : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <NavLink
              to="/request-blood"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Request Blood
            </NavLink>
            <NavLink
              to="/donate-equipment"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Donate Equipment
            </NavLink>
            <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Admin Console (Demo)
            </NavLink>
            <div className="my-2 border-t border-slate-100" />
            <div className="grid grid-cols-2 gap-2 pt-1">
              {currentUser ? (
                <Link
                  to={dashboardTarget}
                  onClick={() => setMobileOpen(false)}
                  className="col-span-2 inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-medical-600"
                >
                  {dashboardLabel}
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-navy-900 border border-slate-300"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-medical-600"
                  >
                    Register Now
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
