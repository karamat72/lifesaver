import React, { useState } from 'react';
import {
  Ambulance,
  Building2,
  HeartHandshake,
  LifeBuoy,
  Pill,
  Stethoscope,
  Accessibility,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Modal } from '../components/Modal';
import { EmergencyLabel, RequestStatusLabel } from '../components/StatusText';
import type { EmergencyLevel, HealthcareCategory } from '../types';

const SERVICES: {
  category: HealthcareCategory;
  title: string;
  description: string;
  note: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    category: 'Medicines',
    title: 'Medicines Assistance',
    description:
      'Receive guidance and referrals to authorized pharmacy aid programs and licensed charitable medication banks.',
    note: 'Referral-only · Licensed pharmacies',
    icon: Pill,
  },
  {
    category: 'Wheelchairs',
    title: 'Wheelchairs',
    description:
      'Request temporary or long-term manual folding wheelchairs and pediatric mobility seating from community partners.',
    note: 'Loan & donation stock',
    icon: Accessibility,
  },
  {
    category: 'Medical Equipment',
    title: 'Medical Equipment',
    description:
      'Access walkers, forearm crutches, adjustable hospital beds, and home recovery monitoring essentials.',
    note: 'Sanitized & inspected aids',
    icon: Stethoscope,
  },
  {
    category: 'Financial Assistance',
    title: 'Financial Assistance Resources',
    description:
      'Locate vetted charitable hospital funds, surgical assistance grants, and medical social-work offices.',
    note: 'Resource directory & referral',
    icon: HeartHandshake,
  },
  {
    category: 'Hospital Information',
    title: 'Hospital Information',
    description:
      'Get help navigating specialty departments, emergency admission desks, and accredited blood bank hours.',
    note: 'Care navigation desk',
    icon: Building2,
  },
  {
    category: 'Medical Transportation',
    title: 'Medical Transportation',
    description:
      'Coordinate accessible non-emergency transport for dialysis, oncology visits, and hospital discharge.',
    note: 'Non-emergency scheduling',
    icon: Ambulance,
  },
  {
    category: 'General Healthcare Support',
    title: 'General Healthcare Support',
    description:
      'Submit a general inquiry when a patient or caregiver needs multi-service coordination or local guidance.',
    note: 'Family & caregiver help',
    icon: LifeBuoy,
  },
];

export const HealthcareAssistancePage: React.FC = () => {
  const { healthcareRequests, addHealthcareRequest, currentUser } = useAppContext();

  const [selectedService, setSelectedService] = useState<HealthcareCategory | null>(null);
  const [form, setForm] = useState({
    applicantName: currentUser?.fullName ?? '',
    email: currentUser?.email ?? '',
    phone: currentUser?.phone ?? '',
    city: currentUser?.city ?? '',
    urgency: 'Standard' as EmergencyLevel,
    description: '',
  });
  const [error, setError] = useState('');

  const openModal = (category: HealthcareCategory) => {
    setSelectedService(category);
    setError('');
    setForm({
      applicantName: currentUser?.fullName ?? '',
      email: currentUser?.email ?? '',
      phone: currentUser?.phone ?? '',
      city: currentUser?.city ?? '',
      urgency: 'Standard',
      description: '',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    if (
      !form.applicantName.trim() ||
      !form.email.includes('@') ||
      !form.phone.trim() ||
      !form.city.trim() ||
      !form.description.trim()
    ) {
      setError('Please complete all required fields describing your support request.');
      return;
    }
    addHealthcareRequest({
      category: selectedService,
      applicantName: form.applicantName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      urgency: form.urgency,
      description: form.description.trim(),
      userId: currentUser?.id,
    });
    setSelectedService(null);
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)]">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-medium text-medical-600 mb-2">Community Care Network</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Healthcare Assistance
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl leading-relaxed">
            Request practical support beyond blood donation — including wheelchairs, medical
            equipment, non-emergency transport, financial aid referrals, and hospital navigation.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.category}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-medical-600" strokeWidth={1.75} />
                  </div>
                  <p className="text-xs text-slate-500 mb-1">{service.note}</p>
                  <h2 className="text-lg font-bold text-navy-900">{service.title}</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal(service.category)}
                  className="mt-6 w-full py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-medical-600 transition-colors"
                >
                  Request Help
                </button>
              </article>
            );
          })}
        </div>

        {/* Recent Requests Table */}
        <section>
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-navy-900">Recent Assistance Requests</h2>
            <p className="text-sm text-slate-600 mt-1">
              Live demonstration ledger reading directly from localStorage.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-5 py-3.5">Reference</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Applicant</th>
                    <th className="px-5 py-3.5">City</th>
                    <th className="px-5 py-3.5">Urgency</th>
                    <th className="px-5 py-3.5">Date</th>
                    <th className="px-5 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {healthcareRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{req.id}</td>
                      <td className="px-5 py-3.5 font-semibold text-navy-900">{req.category}</td>
                      <td className="px-5 py-3.5 text-slate-700">{req.applicantName}</td>
                      <td className="px-5 py-3.5 text-slate-600">{req.city}</td>
                      <td className="px-5 py-3.5">
                        <EmergencyLabel level={req.urgency} />
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-500 tabular-nums">
                        {req.createdAt}
                      </td>
                      <td className="px-5 py-3.5">
                        <RequestStatusLabel status={req.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Request Help Modal */}
      <Modal
        open={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={`Request Help · ${selectedService ?? ''}`}
        subtitle="Submit your request to our local demonstration coordination queue."
      >
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                value={form.applicantName}
                onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">City *</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">Urgency</label>
            <select
              value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value as EmergencyLevel })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
            >
              <option value="Standard">Standard</option>
              <option value="Urgent">Urgent</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1.5">
              How can we assist? *
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Share equipment specifications, transport schedule, or referral details..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-medical-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors"
            >
              Submit Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
