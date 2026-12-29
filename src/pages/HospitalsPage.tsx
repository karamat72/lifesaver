import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, PhoneCall, Search, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { SafeImage } from '../components/SafeImage';
import { MEDIA_ASSETS } from '../styles/tokens';
import type { Hospital } from '../types';

export const HospitalsPage: React.FC = () => {
  const { hospitals } = useAppContext();

  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [bloodBanksOnly, setBloodBanksOnly] = useState(false);
  const [selected, setSelected] = useState<Hospital | null>(null);

  const cities = useMemo(
    () => Array.from(new Set(hospitals.map((h) => h.city))).sort(),
    [hospitals]
  );

  const filtered = useMemo(() => {
    return hospitals.filter((h) => {
      if (bloodBanksOnly && !(h.verified && h.isAuthorizedBloodProvider)) return false;
      if (cityFilter && h.city !== cityFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${h.name} ${h.city} ${h.country} ${h.services.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [hospitals, query, cityFilter, bloodBanksOnly]);

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      {/* Header Banner */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={MEDIA_ASSETS.hospitalExterior}
            alt="Modern international hospital exterior at morning light"
            className="w-full h-full object-cover opacity-30"
            fallbackTitle="Hospitals and Blood Banks Directory"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-xs font-medium text-red-300 mb-2">Sample Demonstration Directory</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Hospitals &amp; Blood Banks
          </h1>
          <p className="mt-3 text-base text-slate-200 max-w-2xl leading-relaxed">
            Explore sample hospital facilities and authorized blood service providers. All entries
            below are fictional sample data for academic demonstration — never assume real-world
            accreditation from demo badges.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter Toolbar */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 mb-8 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hospital name, service, or country..."
              className="w-full rounded-lg border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
            />
          </div>

          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            aria-label="Filter by city"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
          >
            <option value="">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="inline-flex items-center gap-2.5 text-sm font-medium text-navy-900 cursor-pointer whitespace-nowrap px-2">
            <input
              type="checkbox"
              checked={bloodBanksOnly}
              onChange={(e) => setBloodBanksOnly(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-medical-600"
            />
            <span>Authorized blood banks only</span>
          </label>
        </div>

        {/* Directory Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-base font-bold text-navy-900">No hospitals matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCityFilter('');
                setBloodBanksOnly(false);
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-navy-900 text-white text-sm font-semibold"
            >
              Reset Directory Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((h) => (
              <article
                key={h.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="text-slate-500">{h.type}</span>
                    {h.verified && h.isAuthorizedBloodProvider ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified (Sample)
                      </span>
                    ) : (
                      <span className="text-amber-700 font-medium">Pending Review</span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-navy-900">{h.name}</h2>
                  <p className="mt-1.5 text-sm text-slate-600 inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>
                      {h.city}, {h.country}
                    </span>
                  </p>
                  <p className="mt-2 text-xs font-mono text-slate-600 inline-flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{h.phone}</span>
                  </p>
                  <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                    {h.services.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <a
                    href={h.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900"
                  >
                    <span>Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(h)}
                    className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-medical-600 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Hospital Details Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected ? `${selected.type} · Sample Demonstration Entry` : ''}
      >
        {selected && (
          <div className="space-y-5">
            <p className="text-sm text-slate-600 leading-relaxed">{selected.description}</p>

            <dl className="space-y-3 text-sm border-y border-slate-100 py-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-500">Address</dt>
                  <dd className="text-navy-900 font-medium">{selected.address}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-500">Contact</dt>
                  <dd className="font-mono text-xs text-navy-900">
                    {selected.phone} · {selected.email}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs text-slate-500">Operating Hours</dt>
                  <dd className="text-navy-900">{selected.hours}</dd>
                </div>
              </div>
            </dl>

            <div>
              <h3 className="text-xs font-semibold text-navy-900 mb-2">Available Services</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                {selected.services.map((s) => (
                  <li key={s}>· {s}</li>
                ))}
              </ul>
            </div>

            {!selected.isAuthorizedBloodProvider && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                Note: This sample clinic is listed for community healthcare navigation only and is
                not an authorized blood bank provider.
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <a
                href={selected.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                <span>Official Website (Demo)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/request-blood"
                onClick={() => setSelected(null)}
                className="px-5 py-2 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700"
              >
                Request Blood Here
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
