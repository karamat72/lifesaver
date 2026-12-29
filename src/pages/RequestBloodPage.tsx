import React, { useMemo, useState } from 'react';
import { AlertTriangle, Building2, Calendar, Droplets, MapPin } from 'lucide-react';
import { BLOOD_GROUPS, type BloodGroup } from '../styles/tokens';
import { useAppContext } from '../context/AppContext';
import { EmergencyLabel, RequestStatusLabel } from '../components/StatusText';
import type { EmergencyLevel } from '../types';

export const RequestBloodPage: React.FC = () => {
  const { bloodRequests, addBloodRequest, currentUser } = useAppContext();

  const [form, setForm] = useState({
    patientName: '',
    bloodGroup: 'O-' as BloodGroup,
    hospitalName: '',
    city: '',
    hospitalAddress: '',
    unitsRequired: '2',
    requiredDate: new Date().toISOString().slice(0, 10),
    emergencyLevel: 'Urgent' as EmergencyLevel,
    contactPerson: currentUser?.fullName ?? '',
    phone: currentUser?.phone ?? '',
    details: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emergencyFilter, setEmergencyFilter] = useState<string>('All');

  const filteredRequests = useMemo(() => {
    if (emergencyFilter === 'All') return bloodRequests;
    return bloodRequests.filter((r) => r.emergencyLevel === emergencyFilter);
  }, [bloodRequests, emergencyFilter]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.patientName.trim()) next.patientName = 'Patient name is required.';
    if (!form.hospitalName.trim()) next.hospitalName = 'Hospital name is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.hospitalAddress.trim()) next.hospitalAddress = 'Hospital address is required.';
    const units = Number(form.unitsRequired);
    if (!units || units < 1 || units > 20) next.unitsRequired = 'Enter between 1 and 20 units.';
    if (!form.requiredDate) next.requiredDate = 'Select required date.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact person is required.';
    if (form.phone.trim().length < 7) next.phone = 'Enter a valid phone number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    addBloodRequest({
      patientName: form.patientName.trim(),
      bloodGroup: form.bloodGroup,
      hospitalName: form.hospitalName.trim(),
      city: form.city.trim(),
      hospitalAddress: form.hospitalAddress.trim(),
      unitsRequired: Number(form.unitsRequired),
      requiredDate: form.requiredDate,
      emergencyLevel: form.emergencyLevel,
      contactPerson: form.contactPerson.trim(),
      phone: form.phone.trim(),
      details: form.details.trim(),
      userId: currentUser?.id,
    });
    setForm({
      ...form,
      patientName: '',
      hospitalName: '',
      hospitalAddress: '',
      details: '',
      unitsRequired: '2',
    });
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-medical-600 mb-2">Urgent Coordination</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Request Blood
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
            Submit a structured blood request with hospital location, required units, and emergency
            level to coordinate with donors and blood banks.
          </p>

          {/* Professional Emergency Clinical Safety Alert */}
          <div className="mt-7 rounded-xl border border-red-200 bg-red-50 p-5 flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-medical-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-red-950">
                Clinical Safety &amp; Emergency Notice
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-red-900 leading-relaxed">
                For life-threatening emergencies, immediately contact your local emergency services
                or the hospital&rsquo;s on-site blood bank. Actual blood typing, screening,
                cross-matching, and transfusion <strong>must always be handled by licensed healthcare
                professionals</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4"
          >
            <h2 className="text-xl font-bold text-navy-900 mb-1">Submit Blood Request</h2>
            <p className="text-xs text-slate-500 pb-2 border-b border-slate-100">
              All fields marked * are required. Entries persist locally for demonstration.
            </p>

            <div>
              <label htmlFor="req-patient" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Patient Name *
              </label>
              <input
                id="req-patient"
                type="text"
                value={form.patientName}
                onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="Full name or demo reference"
              />
              {errors.patientName && <p className="mt-1 text-xs text-red-600">{errors.patientName}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="req-group" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Blood Group *
                </label>
                <select
                  id="req-group"
                  value={form.bloodGroup}
                  onChange={(e) => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-medical-600 focus:outline-none"
                >
                  {BLOOD_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="req-units" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Required Units *
                </label>
                <input
                  id="req-units"
                  type="number"
                  min={1}
                  max={20}
                  value={form.unitsRequired}
                  onChange={(e) => setForm({ ...form, unitsRequired: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:border-medical-600 focus:outline-none"
                />
                {errors.unitsRequired && (
                  <p className="mt-1 text-xs text-red-600">{errors.unitsRequired}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="req-hospital" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Hospital Name *
              </label>
              <input
                id="req-hospital"
                type="text"
                value={form.hospitalName}
                onChange={(e) => setForm({ ...form, hospitalName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="e.g. St. Jude Civic Medical Center"
              />
              {errors.hospitalName && <p className="mt-1 text-xs text-red-600">{errors.hospitalName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="req-city" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  City *
                </label>
                <input
                  id="req-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                  placeholder="London"
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>
              <div>
                <label htmlFor="req-date" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Required Date *
                </label>
                <input
                  id="req-date"
                  type="date"
                  value={form.requiredDate}
                  onChange={(e) => setForm({ ...form, requiredDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.requiredDate && <p className="mt-1 text-xs text-red-600">{errors.requiredDate}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="req-address" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Hospital Address *
              </label>
              <input
                id="req-address"
                type="text"
                value={form.hospitalAddress}
                onChange={(e) => setForm({ ...form, hospitalAddress: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                placeholder="Street, ward or blood bank entrance"
              />
              {errors.hospitalAddress && (
                <p className="mt-1 text-xs text-red-600">{errors.hospitalAddress}</p>
              )}
            </div>

            <div>
              <label htmlFor="req-level" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Emergency Level *
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Standard', 'Urgent', 'Critical'] as EmergencyLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setForm({ ...form, emergencyLevel: lvl })}
                    className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      form.emergencyLevel === lvl
                        ? lvl === 'Critical'
                          ? 'bg-medical-600 border-medical-600 text-white'
                          : 'bg-navy-900 border-navy-900 text-white'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="req-contact" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Contact Person *
                </label>
                <input
                  id="req-contact"
                  type="text"
                  value={form.contactPerson}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.contactPerson && (
                  <p className="mt-1 text-xs text-red-600">{errors.contactPerson}</p>
                )}
              </div>
              <div>
                <label htmlFor="req-phone" className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="req-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="req-details" className="block text-xs font-semibold text-navy-900 mb-1.5">
                Additional Details
              </label>
              <textarea
                id="req-details"
                rows={3}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Ward desk extension, cross-match instructions, etc."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
            >
              Publish Blood Request
            </button>
          </form>

          {/* Active Emergency Requests Board */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-navy-900">Active Request Board</h2>
                <p className="text-xs text-slate-500">
                  {filteredRequests.length} sample &amp; user-submitted request(s)
                </p>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/70">
                {['All', 'Critical', 'Urgent', 'Standard'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setEmergencyFilter(lvl)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      emergencyFilter === lvl
                        ? 'bg-white text-navy-900 shadow-sm'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {filteredRequests.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
                No requests match this emergency filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <article
                    key={req.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-red-50 border border-red-100 flex flex-col items-center justify-center shrink-0">
                          <span className="font-display text-lg font-extrabold text-medical-600 leading-none">
                            {req.bloodGroup}
                          </span>
                          <span className="text-[11px] font-mono text-red-700 mt-1 tabular-nums">
                            {req.unitsRequired} u
                          </span>
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs mb-1">
                            <EmergencyLabel level={req.emergencyLevel} />
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="font-mono text-slate-500">{req.id}</span>
                          </div>
                          <h3 className="text-base font-bold text-navy-900">{req.patientName}</h3>
                          <p className="mt-1 text-sm text-slate-600 inline-flex items-center gap-1.5">
                            <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{req.hospitalName}</span>
                          </p>
                        </div>
                      </div>
                      <RequestStatusLabel status={req.status} />
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {req.hospitalAddress}, {req.city}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Needed by {req.requiredDate}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Droplets className="w-3.5 h-3.5 text-medical-600" />
                        Contact: {req.contactPerson}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
