import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { BLOOD_GROUPS, type BloodGroup } from '../styles/tokens';
import { useAppContext } from '../context/AppContext';
import type { AvailabilityStatus } from '../types';

export const BecomeDonorPage: React.FC = () => {
  const { addDonor, currentUser } = useAppContext();

  const [form, setForm] = useState({
    fullName: currentUser?.fullName ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    age: '',
    bloodGroup: (currentUser?.bloodGroup ?? 'O+') as BloodGroup,
    gender: '',
    country: currentUser?.country ?? '',
    city: currentUser?.city ?? '',
    area: '',
    lastDonationDate: '',
    availability: 'Available' as AvailabilityStatus,
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.phone.trim().length < 7) next.phone = 'Enter a valid phone number.';
    const ageNum = Number(form.age);
    if (!form.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      next.age = 'Voluntary donors must generally be between 18 and 65 years old.';
    }
    if (!form.country.trim()) next.country = 'Country is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.area.trim()) next.area = 'Area or district is required.';
    if (!form.consent) next.consent = 'Please confirm consent before submitting your demo profile.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    addDonor({
      fullName: form.fullName.trim(),
      bloodGroup: form.bloodGroup,
      age: Number(form.age),
      gender: form.gender || undefined,
      country: form.country.trim(),
      city: form.city.trim(),
      area: form.area.trim(),
      availability: form.availability,
      lastDonationDate: form.lastDonationDate || '',
      consentGranted: form.consent,
      userId: currentUser?.id,
    });
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-medical-600 mb-2">Voluntary Donor Registration</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Become a Blood Donor
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
            Create a voluntary donor profile so nearby hospitals and families can send private,
            consent-based requests. All entries in this demo are saved locally in your browser.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Registration Form */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="rounded-xl border border-emerald-200 bg-white p-8 sm:p-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-navy-900">
                  Donor Profile Registered (Demo)
                </h2>
                <p className="mt-3 text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong>{form.fullName}</strong>. Your{' '}
                  <strong className="text-medical-600">{form.bloodGroup}</strong> profile in{' '}
                  {form.city} is now visible in Find Blood without displaying your private phone
                  number or email.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/find-blood"
                    className="px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-medical-600 transition-colors"
                  >
                    View Find Blood Directory
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    Register Another Donor
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="dnr-name" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="dnr-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="e.g. Omar Malik"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="dnr-email" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="dnr-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="Private — never shown publicly"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="dnr-phone" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="dnr-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="Private — never shown publicly"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="dnr-age" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Age (18–65) *
                      </label>
                      <input
                        id="dnr-age"
                        type="number"
                        min={18}
                        max={65}
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-medical-600 focus:outline-none"
                        placeholder="26"
                      />
                      {errors.age && <p className="mt-1 text-xs text-red-600">{errors.age}</p>}
                    </div>
                    <div>
                      <label htmlFor="dnr-group" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Blood Group *
                      </label>
                      <select
                        id="dnr-group"
                        value={form.bloodGroup}
                        onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold focus:border-medical-600 focus:outline-none"
                      >
                        {BLOOD_GROUPS.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="dnr-gender" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Gender (optional)
                    </label>
                    <select
                      id="dnr-gender"
                      value={form.gender}
                      onChange={(e) => setForm({ ...form, gender: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                    >
                      <option value="">Prefer not to say</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="dnr-country" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Country *
                    </label>
                    <input
                      id="dnr-country"
                      type="text"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="e.g. United Kingdom"
                    />
                    {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country}</p>}
                  </div>

                  <div>
                    <label htmlFor="dnr-city" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      City *
                    </label>
                    <input
                      id="dnr-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="e.g. London"
                    />
                    {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                  </div>

                  <div>
                    <label htmlFor="dnr-area" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Area / District *
                    </label>
                    <input
                      id="dnr-area"
                      type="text"
                      value={form.area}
                      onChange={(e) => setForm({ ...form, area: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                      placeholder="e.g. Kensington"
                    />
                    {errors.area && <p className="mt-1 text-xs text-red-600">{errors.area}</p>}
                  </div>

                  <div>
                    <label htmlFor="dnr-lastdate" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Last Donation Date (if applicable)
                    </label>
                    <input
                      id="dnr-lastdate"
                      type="date"
                      value={form.lastDonationDate}
                      onChange={(e) => setForm({ ...form, lastDonationDate: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="dnr-availability" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Availability *
                    </label>
                    <select
                      id="dnr-availability"
                      value={form.availability}
                      onChange={(e) => setForm({ ...form, availability: e.target.value as AvailabilityStatus })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                    >
                      <option value="Available">Available</option>
                      <option value="Available Soon">Available Soon</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-medical-600 focus:ring-medical-600"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      I consent to display my non-private donor summary (name, blood group, city,
                      area, and availability) in this local demonstration. My email and phone number
                      will stay concealed unless I approve a contact request.
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1.5 text-xs text-red-600">{errors.consent}</p>}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Link
                    to="/find-blood"
                    className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
                  >
                    Submit Donor Registration
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Eligibility & Disclaimer Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-3">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <span>Medical Eligibility Disclaimer</span>
              </div>
              <p className="text-xs text-amber-950/85 leading-relaxed">
                Online registration does <strong>not</strong> constitute medical clearance to donate
                blood. A licensed healthcare professional at an authorized blood bank must conduct
                health screening, hemoglobin testing, blood pressure checks, and infection
                screening before every donation.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold text-navy-900 mb-3">General Preparation Checklist</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-medical-600 shrink-0 mt-0.5" />
                  <span>Age generally between 18 and 65 years and feeling healthy on donation day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-medical-600 shrink-0 mt-0.5" />
                  <span>Minimum recommended interval between whole blood donations is typically 56+ days.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-medical-600 shrink-0 mt-0.5" />
                  <span>Stay hydrated, eat a balanced meal beforehand, and carry valid ID to the blood bank.</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
