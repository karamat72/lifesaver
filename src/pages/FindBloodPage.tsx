import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Lock, MapPin, Search, ShieldCheck } from 'lucide-react';
import { BLOOD_GROUPS, type BloodGroup } from '../styles/tokens';
import { useAppContext } from '../context/AppContext';
import { AvailabilityLabel } from '../components/StatusText';
import { Modal } from '../components/Modal';
import type { Donor } from '../types';

export const FindBloodPage: React.FC = () => {
  const { donors, addDonorContactRequest, currentUser } = useAppContext();
  const [searchParams] = useSearchParams();
  const initialGroup = (searchParams.get('group') ?? '') as BloodGroup | '';
  const initialCity = searchParams.get('city') ?? '';
  const initialAvailability = searchParams.get('availability') ?? '';

  const [bloodGroup, setBloodGroup] = useState<string>(
    BLOOD_GROUPS.includes(initialGroup as BloodGroup) ? initialGroup : ''
  );
  const [country, setCountry] = useState('');
  const [city, setCity] = useState(initialCity);
  const [area, setArea] = useState('');
  const [availability, setAvailability] = useState(initialAvailability);
  const [requiredDate, setRequiredDate] = useState('');

  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [contactForm, setContactForm] = useState({
    requesterName: currentUser?.fullName ?? '',
    requesterEmail: currentUser?.email ?? '',
    requesterPhone: currentUser?.phone ?? '',
    reason: '',
    requiredDate: '',
  });
  const [formError, setFormError] = useState('');

  const countries = useMemo(
    () => Array.from(new Set(donors.map((d) => d.country))).sort(),
    [donors]
  );

  const filteredDonors = useMemo(() => {
    return donors.filter((d) => {
      if (bloodGroup && d.bloodGroup !== bloodGroup) return false;
      if (country && d.country !== country) return false;
      if (city && !d.city.toLowerCase().includes(city.trim().toLowerCase())) return false;
      if (area && !d.area.toLowerCase().includes(area.trim().toLowerCase())) return false;
      if (availability && d.availability !== availability) return false;
      // Basic eligibility filter if required date is selected: at least 56 days after last donation
      if (requiredDate && d.lastDonationDate) {
        const diffDays =
          (new Date(requiredDate).getTime() - new Date(d.lastDonationDate).getTime()) /
          (1000 * 60 * 60 * 24);
        if (diffDays < 56) return false;
      }
      return true;
    });
  }, [donors, bloodGroup, country, city, area, availability, requiredDate]);

  const resetFilters = () => {
    setBloodGroup('');
    setCountry('');
    setCity('');
    setArea('');
    setAvailability('');
    setRequiredDate('');
  };

  const openContactModal = (donor: Donor) => {
    setSelectedDonor(donor);
    setFormError('');
    setContactForm({
      requesterName: currentUser?.fullName ?? '',
      requesterEmail: currentUser?.email ?? '',
      requesterPhone: currentUser?.phone ?? '',
      reason: '',
      requiredDate: requiredDate || new Date().toISOString().slice(0, 10),
    });
  };

  const submitContactRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDonor) return;
    if (
      !contactForm.requesterName.trim() ||
      !contactForm.requesterEmail.includes('@') ||
      !contactForm.requesterPhone.trim() ||
      !contactForm.reason.trim()
    ) {
      setFormError('Please provide your name, valid email, phone number, and hospital context.');
      return;
    }
    addDonorContactRequest({
      donorId: selectedDonor.id,
      donorName: selectedDonor.fullName,
      bloodGroup: selectedDonor.bloodGroup,
      requesterName: contactForm.requesterName.trim(),
      requesterEmail: contactForm.requesterEmail.trim(),
      requesterPhone: contactForm.requesterPhone.trim(),
      reason: contactForm.reason.trim(),
      requiredDate: contactForm.requiredDate || new Date().toISOString().slice(0, 10),
    });
    setSelectedDonor(null);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-medical-600 mb-2">Sample Donor Directory</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Find Blood Donors
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
            Filter sample donors by blood group, location, availability, and target date. Private
            contact details remain hidden and are never exposed without donor consent.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filters Panel */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <div>
              <label htmlFor="filter-group" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Blood Group
              </label>
              <select
                id="filter-group"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              >
                <option value="">All Groups</option>
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-country" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Country
              </label>
              <select
                id="filter-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              >
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-city" className="block text-xs font-semibold text-navy-900 mb-1.5">
                City
              </label>
              <input
                id="filter-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. London"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="filter-area" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Area / District
              </label>
              <input
                id="filter-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Camden"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="filter-availability" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Availability
              </label>
              <select
                id="filter-availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              >
                <option value="">Any Status</option>
                <option value="Available">Available</option>
                <option value="Available Soon">Available Soon</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-date" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Required Date
              </label>
              <input
                id="filter-date"
                type="date"
                value={requiredDate}
                onChange={(e) => setRequiredDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-medical-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-navy-900" />
              <span>Showing {filteredDonors.length} of {donors.length} donors · Private phone &amp; email concealed</span>
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-medical-600 hover:text-medical-700"
            >
              Reset all filters
            </button>
          </div>
        </div>

        {/* Donor Cards Grid */}
        {filteredDonors.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <Search className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-navy-900">No matching donors found</h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Try loosening your area, availability, or required date filter (we hide donors within
              56 days of their last donation).
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-medical-600 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor) => (
              <article
                key={donor.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        {donor.verified ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Verified Sample Profile
                          </span>
                        ) : (
                          <span>Unverified Sample Profile</span>
                        )}
                      </p>
                      <h2 className="mt-1.5 text-lg font-bold text-navy-900">{donor.fullName}</h2>
                    </div>
                    <div className="w-14 h-14 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                      <span className="font-display text-xl font-extrabold text-medical-600 tabular-nums">
                        {donor.bloodGroup}
                      </span>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>
                        {donor.area}, {donor.city} · {donor.country}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="font-mono text-xs tabular-nums">
                        Last donation: {donor.lastDonationDate || 'First-time donor'}
                      </span>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <AvailabilityLabel status={donor.availability} />
                  <button
                    type="button"
                    onClick={() => openContactModal(donor)}
                    className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-medical-600 transition-colors whitespace-nowrap"
                  >
                    Request Contact
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Consent-Gated Contact Request Modal */}
      <Modal
        open={Boolean(selectedDonor)}
        onClose={() => setSelectedDonor(null)}
        title={`Request Contact · ${selectedDonor?.fullName ?? ''}`}
        subtitle={
          selectedDonor
            ? `Blood Group ${selectedDonor.bloodGroup} · ${selectedDonor.city}, ${selectedDonor.country}`
            : ''
        }
      >
        <div className="mb-5 rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
          <strong className="text-navy-900">Privacy Protection:</strong> Personal contact details
          are not shared directly on this website. Submitting this form records a consent request
          so the donor can review your hospital need before responding.
        </div>

        {formError && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
            {formError}
          </div>
        )}

        <form onSubmit={submitContactRequest} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Your Name</label>
              <input
                type="text"
                value={contactForm.requesterName}
                onChange={(e) => setContactForm({ ...contactForm, requesterName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="Full name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Phone Number</label>
              <input
                type="tel"
                value={contactForm.requesterPhone}
                onChange={(e) => setContactForm({ ...contactForm, requesterPhone: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="+44 20 7946 0000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Email Address</label>
              <input
                type="email"
                value={contactForm.requesterEmail}
                onChange={(e) => setContactForm({ ...contactForm, requesterEmail: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="you@example.org"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">Required Date</label>
              <input
                type="date"
                value={contactForm.requiredDate}
                onChange={(e) => setContactForm({ ...contactForm, requiredDate: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">
              Hospital &amp; Request Context
            </label>
            <textarea
              rows={3}
              value={contactForm.reason}
              onChange={(e) => setContactForm({ ...contactForm, reason: e.target.value })}
              placeholder="Include hospital name, blood bank desk contact, and units needed..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSelectedDonor(null)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
            >
              Send Consent Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
