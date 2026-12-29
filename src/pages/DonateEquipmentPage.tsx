import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { RequestStatusLabel } from '../components/StatusText';
import { MEDIA_ASSETS } from '../styles/tokens';
import type { DonationItemType, EquipmentDonation } from '../types';

const ITEM_TYPES: DonationItemType[] = [
  'Wheelchair',
  'Walking Stick / Crutches',
  'Hospital Bed',
  'Monitoring Equipment',
  'Approved Medical Aid',
  'Medicine Referral (Licensed Program)',
];

export const DonateEquipmentPage: React.FC = () => {
  const { donations, addDonation, currentUser } = useAppContext();

  const [form, setForm] = useState({
    donorName: currentUser?.fullName ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    city: currentUser?.city ?? '',
    itemType: 'Wheelchair' as DonationItemType,
    itemName: '',
    condition: 'Gently Used' as EquipmentDonation['condition'],
    quantity: '1',
    expiryDate: '',
    notes: '',
    safetyChecked: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isMedicineReferral = form.itemType === 'Medicine Referral (Licensed Program)';

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.donorName.trim()) next.donorName = 'Donor name is required.';
    if (!form.email.includes('@')) next.email = 'Valid email required.';
    if (form.phone.trim().length < 7) next.phone = 'Valid phone required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.itemName.trim()) next.itemName = 'Item description/name is required.';
    if (!Number(form.quantity) || Number(form.quantity) < 1) next.quantity = 'Enter valid quantity.';
    if (isMedicineReferral) {
      if (!form.expiryDate) {
        next.expiryDate = 'Expiry date is mandatory for medicine referrals.';
      } else if (new Date(form.expiryDate).getTime() <= Date.now()) {
        next.expiryDate = 'Expired medicines cannot be referred. Contact a pharmacy disposal program.';
      }
    }
    if (!form.safetyChecked) {
      next.safetyChecked = 'Please confirm the safety and eligibility declaration.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    addDonation({
      donorName: form.donorName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      itemType: form.itemType,
      itemName: form.itemName.trim(),
      condition: isMedicineReferral ? 'Unopened (Referral Check)' : form.condition,
      quantity: Number(form.quantity),
      expiryDate: isMedicineReferral ? form.expiryDate : undefined,
      notes: form.notes.trim(),
      isMedicineReferral,
      userId: currentUser?.id,
    });
    setForm({
      ...form,
      itemName: '',
      quantity: '1',
      expiryDate: '',
      notes: '',
      safetyChecked: false,
    });
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-medical-600 mb-2">Community Donations</p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Donate Medical Equipment &amp; Refer Medicines
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                Offer unused wheelchairs, walking sticks, hospital beds, and approved medical aids
                directly to community support hubs. For medicines, submissions are strictly routed
                as referrals to authorized, licensed programs.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                <SafeImage
                  src={MEDIA_ASSETS.equipmentRoom}
                  alt="Clean organized hospital logistics room with wheelchairs and walking aids"
                  className="w-full h-full object-cover"
                  fallbackTitle="Medical Equipment Donation Hub"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="text-xl font-bold text-navy-900">Submit Donation Offer</h2>
              <p className="text-xs text-slate-500 mt-1">
                All equipment donations are reviewed before clinic pickup or community assignment.
              </p>
            </div>

            {isMedicineReferral && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-950 leading-relaxed">
                  <strong>Medicine Referral Policy:</strong> LIFESAVER does <strong>not</strong>{' '}
                  facilitate direct person-to-person medicine transfers. Only unopened, sealed
                  medications with valid future expiry dates may be referred to authorized donation
                  programs or licensed pharmacy organizations.
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Item Category *
                </label>
                <select
                  value={form.itemType}
                  onChange={(e) => setForm({ ...form, itemType: e.target.value as DonationItemType })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                >
                  {ITEM_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Item Name / Model *
                </label>
                <input
                  type="text"
                  value={form.itemName}
                  onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                  placeholder={isMedicineReferral ? 'Sealed medication name & dosage' : 'e.g. Folding transit wheelchair'}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.itemName && <p className="mt-1 text-xs text-red-600">{errors.itemName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Condition *
                </label>
                <select
                  disabled={isMedicineReferral}
                  value={isMedicineReferral ? 'Unopened (Referral Check)' : form.condition}
                  onChange={(e) =>
                    setForm({ ...form, condition: e.target.value as EquipmentDonation['condition'] })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm disabled:bg-slate-100 focus:border-medical-600 focus:outline-none"
                >
                  <option value="New / Sealed">New / Sealed</option>
                  <option value="Gently Used">Gently Used</option>
                  <option value="Refurbished">Refurbished</option>
                  <option value="Unopened (Referral Check)">Unopened (Referral Check)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">Qty *</label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-mono focus:border-medical-600 focus:outline-none"
                  />
                  {errors.quantity && <p className="mt-1 text-xs text-red-600">{errors.quantity}</p>}
                </div>
                {isMedicineReferral && (
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Expiry Date *
                    </label>
                    <input
                      type="date"
                      value={form.expiryDate}
                      onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-2.5 text-xs focus:border-medical-600 focus:outline-none"
                    />
                    {errors.expiryDate && (
                      <p className="mt-1 text-xs text-red-600">{errors.expiryDate}</p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Donor Name *
                </label>
                <input
                  type="text"
                  value={form.donorName}
                  onChange={(e) => setForm({ ...form, donorName: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.donorName && <p className="mt-1 text-xs text-red-600">{errors.donorName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">City *</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">Phone *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Pickup Notes &amp; Inspection Details
              </label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Share condition details, storage conditions (for medicines), or preferred pickup timing."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.safetyChecked}
                  onChange={(e) => setForm({ ...form, safetyChecked: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-medical-600"
                />
                <span className="text-xs text-slate-600 leading-relaxed">
                  {isMedicineReferral
                    ? 'I confirm these medicines are unopened, properly stored, unexpired, and submitted solely for referral to an authorized donation program.'
                    : 'I confirm this medical equipment is clean, structurally safe, eligible for community reuse, and free of hazardous damage.'}
                </span>
              </label>
              {errors.safetyChecked && (
                <p className="mt-1 text-xs text-red-600">{errors.safetyChecked}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
            >
              {isMedicineReferral ? 'Submit Medicine Referral' : 'Submit Equipment Donation'}
            </button>
          </form>

          {/* Guidelines & Accepted Items */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-navy-900 mb-3">
                Eligible Equipment Donations
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>· Manual &amp; transit wheelchairs</li>
                <li>· Walking sticks, canes, walkers &amp; forearm crutches</li>
                <li>· Adjustable home hospital beds &amp; overbed tables</li>
                <li>· Unopened BP monitors, pulse oximeters &amp; thermometers</li>
                <li>· Approved mobility braces and rehabilitation aids</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-navy-950 text-white p-6">
              <h3 className="text-base font-bold mb-2">Strict Medicine Safety Checks</h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                Opened blister packs, controlled substances, temperature-sensitive biologics, or
                expired medicines cannot be accepted. Authorized pharmacy partners always inspect
                packaging integrity, storage history, and expiry dates before redistribution.
              </p>
            </div>
          </aside>
        </div>

        {/* Donation Tracking Table */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-navy-900">Donation &amp; Referral Tracker</h2>
            <p className="text-sm text-slate-600 mt-1">
              Track review status of submitted equipment donations and medicine referrals.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-5 py-3.5">ID</th>
                    <th className="px-5 py-3.5">Item</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Qty</th>
                    <th className="px-5 py-3.5">City</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {donations.map((don) => (
                    <tr key={don.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{don.id}</td>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-navy-900">{don.itemName}</p>
                        <p className="text-xs text-slate-500">
                          {don.condition}
                          {don.expiryDate ? ` · Exp ${don.expiryDate}` : ''}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-700">{don.itemType}</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums">{don.quantity}</td>
                      <td className="px-5 py-3.5 text-slate-600">{don.city}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums">
                        {don.createdAt}
                      </td>
                      <td className="px-5 py-3.5">
                        <RequestStatusLabel status={don.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
