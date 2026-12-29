import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BarChart3,
  Building2,
  Download,
  Droplets,
  HeartHandshake,
  LayoutDashboard,
  Menu,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { EmergencyLabel, RequestStatusLabel } from '../components/StatusText';
import { useAppContext } from '../context/AppContext';
import { BLOOD_GROUPS } from '../styles/tokens';
import { MONTHLY_ANALYTICS_SERIES } from '../data/seedData';

type AdminTab =
  | 'overview'
  | 'donors'
  | 'requests'
  | 'healthcare'
  | 'hospitals'
  | 'users'
  | 'reports';

const PIE_COLORS = ['#D97706', '#172554', '#16A34A', '#DC2626'];

export const AdminDashboard: React.FC = () => {
  const {
    users,
    donors,
    bloodRequests,
    healthcareRequests,
    donations,
    hospitals,
    updateDonorVerification,
    deleteDonor,
    updateBloodRequestStatus,
    deleteBloodRequest,
    updateHealthcareRequestStatus,
    updateDonationStatus,
    toggleHospitalVerification,
    toggleUserStatus,
    resetDemoData,
    addToast,
  } = useAppContext();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingCount = useMemo(
    () =>
      bloodRequests.filter((r) => r.status === 'Pending').length +
      healthcareRequests.filter((r) => r.status === 'Pending').length +
      donations.filter((d) => d.status === 'Pending').length,
    [bloodRequests, healthcareRequests, donations]
  );

  const completedCount = useMemo(
    () =>
      bloodRequests.filter((r) => r.status === 'Completed').length +
      healthcareRequests.filter((r) => r.status === 'Completed').length +
      donations.filter((d) => d.status === 'Completed').length,
    [bloodRequests, healthcareRequests, donations]
  );

  const bloodGroupChart = useMemo(
    () =>
      BLOOD_GROUPS.map((group) => ({
        group,
        donors: donors.filter((d) => d.bloodGroup === group).length,
        requests: bloodRequests.filter((r) => r.bloodGroup === group).length,
      })),
    [donors, bloodRequests]
  );

  const statusChart = useMemo(
    () => [
      {
        name: 'Pending',
        value: bloodRequests.filter((r) => r.status === 'Pending').length,
      },
      {
        name: 'Approved',
        value: bloodRequests.filter((r) => r.status === 'Approved').length,
      },
      {
        name: 'Completed',
        value: bloodRequests.filter((r) => r.status === 'Completed').length,
      },
      {
        name: 'Rejected',
        value: bloodRequests.filter((r) => r.status === 'Rejected').length,
      },
    ],
    [bloodRequests]
  );

  const exportCsv = (filename: string, rows: Record<string, string | number | boolean | undefined>[]) => {
    if (!rows.length) {
      addToast('Nothing to export', 'info');
      return;
    }
    const headers = Object.keys(rows[0]);
    const csv = [
      headers.join(','),
      ...rows.map((row) =>
        headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    addToast(`Exported ${filename}`, 'success');
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'donors', label: 'Donor Management', icon: ShieldCheck },
    { id: 'requests', label: 'Blood Requests', icon: Droplets },
    { id: 'healthcare', label: 'Healthcare & Aid', icon: HeartHandshake },
    { id: 'hospitals', label: 'Hospital Verification', icon: Building2 },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'reports', label: 'Reports & Export', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Admin Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-navy-950 text-slate-200 flex flex-col justify-between transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="h-16 px-6 flex items-center justify-between border-b border-white/10">
            <Link to="/">
              <Logo inverted />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-300 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    active
                      ? 'bg-medical-600 text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <Link
            to="/"
            className="block px-3.5 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Back to Public Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-navy-900"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm font-medium text-slate-600 truncate">
              Admin Console · <span className="text-navy-900 font-semibold">Demo Access Mode</span>
            </p>
          </div>
          <Link
            to="/dashboard"
            className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            Switch to User View
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full space-y-6">
          {/* Demo Admin RBAC Separation Banner */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 flex items-start gap-3 text-xs text-amber-950">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-800" />
            <span>
              <strong>Demo Admin Access Notice:</strong> This administration console runs entirely
              in your browser against <code>localStorage</code>. Production systems must enforce
              server-side role-based access control (RBAC) and authenticated audit logs.
            </span>
          </div>

          {tab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
                  Platform Overview &amp; Analytics
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Live summary of demo users, voluntary donors, blood requests, and healthcare aid.
                </p>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Total Users', val: users.length, tone: 'text-navy-900' },
                  { label: 'Registered Donors', val: donors.length, tone: 'text-navy-900' },
                  { label: 'Blood Requests', val: bloodRequests.length, tone: 'text-medical-600' },
                  { label: 'Pending Requests', val: pendingCount, tone: 'text-amber-700' },
                  { label: 'Completed', val: completedCount, tone: 'text-emerald-700' },
                  { label: 'Healthcare Aid', val: healthcareRequests.length, tone: 'text-navy-900' },
                ].map((k) => (
                  <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">{k.label}</p>
                    <p className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums ${k.tone}`}>
                      {k.val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-base font-bold text-navy-900 mb-1">
                    Donors vs. Blood Requests by Group
                  </h2>
                  <p className="text-xs text-slate-500 mb-5">Live counts from localStorage</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={bloodGroupChart}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="group" tick={{ fontSize: 12, fill: '#334155' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#334155' }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Bar dataKey="donors" name="Donors" fill="#172554" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="requests" name="Requests" fill="#DC2626" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-base font-bold text-navy-900 mb-1">
                    Blood Request Status Mix
                  </h2>
                  <p className="text-xs text-slate-500 mb-5">Workflow stage distribution</p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusChart}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={52}
                          outerRadius={82}
                          paddingAngle={2}
                        >
                          {statusChart.map((entry, idx) => (
                            <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-12 rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-base font-bold text-navy-900 mb-1">
                    Six-Month Coordination Activity (Illustrative Trend)
                  </h2>
                  <p className="text-xs text-slate-500 mb-5">
                    Sample monthly blood donations, requests, and healthcare assistance entries
                  </p>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MONTHLY_ANALYTICS_SERIES}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#334155' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#334155' }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Line
                          type="monotone"
                          dataKey="donations"
                          name="Donor Registrations"
                          stroke="#172554"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="requests"
                          name="Blood Requests"
                          stroke="#DC2626"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="healthcare"
                          name="Healthcare Requests"
                          stroke="#16A34A"
                          strokeWidth={2}
                          dot={{ r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'donors' && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold text-navy-900">Donor Management</h1>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Donor</th>
                        <th className="px-5 py-3.5">Group</th>
                        <th className="px-5 py-3.5">Location</th>
                        <th className="px-5 py-3.5">Availability</th>
                        <th className="px-5 py-3.5">Verification</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {donors.map((d) => (
                        <tr key={d.id}>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-navy-900">{d.fullName}</p>
                            <p className="text-xs font-mono text-slate-400">{d.id}</p>
                          </td>
                          <td className="px-5 py-3.5 font-mono font-semibold text-medical-600">
                            {d.bloodGroup}
                          </td>
                          <td className="px-5 py-3.5 text-slate-600">
                            {d.city}, {d.country}
                          </td>
                          <td className="px-5 py-3.5 text-slate-700">{d.availability}</td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`text-xs font-semibold ${
                                d.verified ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {d.verified ? 'Verified (Demo)' : 'Unverified'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => updateDonorVerification(d.id, !d.verified)}
                              className="px-2.5 py-1 rounded border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                            >
                              {d.verified ? 'Unverify' : 'Verify'}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteDonor(d.id)}
                              className="px-2.5 py-1 rounded border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {tab === 'requests' && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold text-navy-900">Blood Request Management</h1>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Patient / Hospital</th>
                        <th className="px-5 py-3.5">Group</th>
                        <th className="px-5 py-3.5">Urgency</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {bloodRequests.map((r) => (
                        <tr key={r.id}>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold text-navy-900">{r.patientName}</p>
                            <p className="text-xs text-slate-500">
                              {r.hospitalName} · {r.city}
                            </p>
                          </td>
                          <td className="px-5 py-3.5 font-mono font-semibold text-medical-600">
                            {r.bloodGroup} ({r.unitsRequired}u)
                          </td>
                          <td className="px-5 py-3.5">
                            <EmergencyLabel level={r.emergencyLevel} />
                          </td>
                          <td className="px-5 py-3.5">
                            <RequestStatusLabel status={r.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => updateBloodRequestStatus(r.id, 'Approved')}
                              className="px-2.5 py-1 rounded border border-blue-200 text-xs font-semibold text-blue-900 hover:bg-blue-50"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => updateBloodRequestStatus(r.id, 'Completed')}
                              className="px-2.5 py-1 rounded border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                            >
                              Complete
                            </button>
                            <button
                              type="button"
                              onClick={() => updateBloodRequestStatus(r.id, 'Rejected')}
                              className="px-2.5 py-1 rounded border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                            >
                              Reject
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteBloodRequest(r.id)}
                              className="px-2 py-1 rounded text-xs text-slate-500 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {tab === 'healthcare' && (
            <div className="space-y-8">
              <section className="space-y-4">
                <h1 className="text-2xl font-bold text-navy-900">Healthcare Assistance Requests</h1>
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-5 py-3">Applicant</th>
                          <th className="px-5 py-3">Category</th>
                          <th className="px-5 py-3">City</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {healthcareRequests.map((h) => (
                          <tr key={h.id}>
                            <td className="px-5 py-3.5 font-semibold text-navy-900">
                              {h.applicantName}
                            </td>
                            <td className="px-5 py-3.5 text-slate-700">{h.category}</td>
                            <td className="px-5 py-3.5 text-slate-600">{h.city}</td>
                            <td className="px-5 py-3.5">
                              <RequestStatusLabel status={h.status} />
                            </td>
                            <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => updateHealthcareRequestStatus(h.id, 'Approved')}
                                className="px-2.5 py-1 rounded border border-blue-200 text-xs font-semibold text-blue-900 hover:bg-blue-50"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => updateHealthcareRequestStatus(h.id, 'Completed')}
                                className="px-2.5 py-1 rounded border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                              >
                                Complete
                              </button>
                              <button
                                type="button"
                                onClick={() => updateHealthcareRequestStatus(h.id, 'Rejected')}
                                className="px-2.5 py-1 rounded border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                Reject
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-xl font-bold text-navy-900">
                  Equipment Donations &amp; Medicine Referrals
                </h2>
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-5 py-3">Item</th>
                          <th className="px-5 py-3">Donor</th>
                          <th className="px-5 py-3">Qty</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {donations.map((d) => (
                          <tr key={d.id}>
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-navy-900">{d.itemName}</p>
                              <p className="text-xs text-slate-500">{d.itemType}</p>
                            </td>
                            <td className="px-5 py-3.5 text-slate-700">{d.donorName}</td>
                            <td className="px-5 py-3.5 font-mono tabular-nums">{d.quantity}</td>
                            <td className="px-5 py-3.5">
                              <RequestStatusLabel status={d.status} />
                            </td>
                            <td className="px-5 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => updateDonationStatus(d.id, 'Approved')}
                                className="px-2.5 py-1 rounded border border-blue-200 text-xs font-semibold text-blue-900 hover:bg-blue-50"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => updateDonationStatus(d.id, 'Completed')}
                                className="px-2.5 py-1 rounded border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                              >
                                Complete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>
          )}

          {tab === 'hospitals' && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold text-navy-900">Hospital Verification (Sample)</h1>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Facility</th>
                        <th className="px-5 py-3.5">Type</th>
                        <th className="px-5 py-3.5">Location</th>
                        <th className="px-5 py-3.5">Demo Status</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {hospitals.map((h) => (
                        <tr key={h.id}>
                          <td className="px-5 py-3.5 font-semibold text-navy-900">{h.name}</td>
                          <td className="px-5 py-3.5 text-slate-600">{h.type}</td>
                          <td className="px-5 py-3.5 text-slate-600">
                            {h.city}, {h.country}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`text-xs font-semibold ${
                                h.verified ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {h.verified ? 'Verified (Sample)' : 'Pending Verification'}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => toggleHospitalVerification(h.id)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                            >
                              {h.verified ? 'Revoke Demo Badge' : 'Approve Demo Badge'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {tab === 'users' && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold text-navy-900">User Management</h1>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-5 py-3.5">Name</th>
                        <th className="px-5 py-3.5">Email</th>
                        <th className="px-5 py-3.5">Role</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td className="px-5 py-3.5 font-semibold text-navy-900">{u.fullName}</td>
                          <td className="px-5 py-3.5 font-mono text-xs text-slate-600">{u.email}</td>
                          <td className="px-5 py-3.5 capitalize text-slate-700">{u.role}</td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`text-xs font-semibold ${
                                u.status === 'Active' ? 'text-emerald-700' : 'text-red-700'
                              }`}
                            >
                              {u.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => toggleUserStatus(u.id)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                            >
                              {u.status === 'Active' ? 'Suspend' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {tab === 'reports' && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-navy-900">Reports Management</h1>
                <p className="text-sm text-slate-600 mt-1">
                  Download CSV snapshots of current local demonstration datasets for project
                  presentations or Waterfall testing reviews.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Registered Donors Report',
                    count: donors.length,
                    desc: 'Export blood group, city, availability, and verification status (no private phone/email).',
                    onExport: () =>
                      exportCsv(
                        'lifesaver-donors.csv',
                        donors.map((d) => ({
                          id: d.id,
                          fullName: d.fullName,
                          bloodGroup: d.bloodGroup,
                          city: d.city,
                          country: d.country,
                          availability: d.availability,
                          verified: d.verified,
                        }))
                      ),
                  },
                  {
                    title: 'Blood Requests Ledger',
                    count: bloodRequests.length,
                    desc: 'Export emergency tiers, hospital locations, required units, and workflow statuses.',
                    onExport: () =>
                      exportCsv(
                        'lifesaver-blood-requests.csv',
                        bloodRequests.map((r) => ({
                          id: r.id,
                          patientName: r.patientName,
                          bloodGroup: r.bloodGroup,
                          hospitalName: r.hospitalName,
                          unitsRequired: r.unitsRequired,
                          emergencyLevel: r.emergencyLevel,
                          status: r.status,
                          requiredDate: r.requiredDate,
                        }))
                      ),
                  },
                  {
                    title: 'Healthcare & Donations CSV',
                    count: healthcareRequests.length + donations.length,
                    desc: 'Combined export of equipment donations and community healthcare requests.',
                    onExport: () =>
                      exportCsv('lifesaver-donations.csv', [
                        ...donations.map((d) => ({
                          type: 'Donation',
                          id: d.id,
                          title: d.itemName,
                          category: d.itemType,
                          city: d.city,
                          status: d.status,
                          date: d.createdAt,
                        })),
                        ...healthcareRequests.map((h) => ({
                          type: 'Assistance',
                          id: h.id,
                          title: h.applicantName,
                          category: h.category,
                          city: h.city,
                          status: h.status,
                          date: h.createdAt,
                        })),
                      ]),
                  },
                ].map((rep) => (
                  <div
                    key={rep.title}
                    className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums">
                        {rep.count}
                      </p>
                      <h2 className="mt-2 text-base font-bold text-navy-900">{rep.title}</h2>
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{rep.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={rep.onExport}
                      className="mt-6 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-medical-600 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
