import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" className="inline-block">
              <Logo inverted />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Connecting donors and patients with care, compassion, and transparent coordination.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Academic demonstration using sample local data. No real patient or donor records are
              stored.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/find-blood" className="hover:text-white transition-colors">
                  Find Blood
                </Link>
              </li>
              <li>
                <Link to="/become-donor" className="hover:text-white transition-colors">
                  Donate Blood
                </Link>
              </li>
              <li>
                <Link to="/request-blood" className="hover:text-white transition-colors">
                  Request Blood
                </Link>
              </li>
              <li>
                <Link to="/healthcare-assistance" className="hover:text-white transition-colors">
                  Health Help
                </Link>
              </li>
              <li>
                <Link to="/hospitals" className="hover:text-white transition-colors">
                  Hospitals
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Support &amp; Portals</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/donate-equipment" className="hover:text-white transition-colors">
                  Donate Medical Equipment
                </Link>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-white transition-colors">
                  FAQs &amp; Safety Policies
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Console (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Card matching reference */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-gradient-to-br from-medical-600 via-medical-700 to-navy-900 p-6 text-white shadow-lg">
              <h3 className="text-lg font-bold">Become a Lifesaver Today</h3>
              <p className="mt-1 text-sm text-red-100">
                Your voluntary blood donation can be someone&rsquo;s hope.
              </p>
              <Link
                to="/become-donor"
                className="mt-5 inline-flex w-full items-center justify-center py-2.5 px-4 rounded-lg bg-white text-navy-900 text-sm font-bold hover:bg-red-50 transition-colors"
              >
                Register as Donor
              </Link>
              <p className="mt-3 text-center text-[11px] text-red-100/90">
                100% Voluntary · Privacy-First · Free for Patients
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Lifesaver · Academic Waterfall Model Demo · All
            transfusions must be performed by licensed hospitals.
          </p>
          <p className="font-mono text-white font-semibold whitespace-nowrap tabular-nums">
            Demo Helpline: 0800 123 4567
          </p>
        </div>
      </div>
    </footer>
  );
};
