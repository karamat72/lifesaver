import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Droplets,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Menu,
  PackageCheck,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { AvailabilityLabel, EmergencyLabel, RequestStatusLabel } from '../components/StatusText';
import { useAppContext } from '../context/AppContext';
import { BLOOD_GROUPS, type BloodGroup } from '../styles/tokens';
import type { AvailabilityStatus } from '../types';

type Tab =
  | 'overview'
  | 'blood'
  | 'donor'
  | 'healthcare'
  | 'donations'
  | 'notifications'
  | 'profile';

export const UserDashboard: React.FC = () => {
  const {
    currentUser,
    loginAsDemo,
    logout,
    bloodRequests,
    donors,
    healthcareRequests,
    donations,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
    updateDonorAvailability,
  } = useAppContext();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: currentUser?.fullName ?? '',
    phone: currentUser?.phone ?? '',
    city: currentUser?.city ?? '',
    country: currentUser?.country ?? '',
    bloodGroup: (currentUser?.bloodGroup ?? 'O+') as BloodGroup,
  });

  const user = currentUser;

  const myBloodRequests = useMemo(
    () => (user ? bloodRequests.filter((r) => r.userId === user.id) : []),
    [bloodRequests, user]
  );
  const myDonorProfiles = useMemo(
    () => (user ? donors.filter((d) => d.userId === user.id) : []),
    [donors, user]
  );
  const myHealthcareRequests = useMemo(
    () => (user ? healthcareRequests.filter((r) => r.userId === user.id) : []),
    [healthcareRequests, user]
  );
  const myDonations = useMemo(
    () => (user ? donations.filter((d) => d.userId === user.id) : []),
    [donations, user]
  );
  const myNotifications = useMemo(
    () => (user ? notifications.filter((n) => !n.userId || n.userId === user.id) : notifications),
    [notifications, user]
  );
  const unreadCount = myNotifications.filter((n) => !n.read).length;

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <Logo className="mb-6" />
        <div className="max-w-md w-full rounded-xl border border-slate-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-navy-900">Sign in to view your dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">
            Access your requests, donor profile, donations, and notifications using simulated demo
            authentication.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                const u = loginAsDemo('user');
                setProfileForm({
                  fullName: u.fullName,
                  phone: u.phone,
                  city: u.city,
                  country: u.country,
                  bloodGroup: u.bloodGroup,
                });
              }}
              className="w-full py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700"
            >
              Continue as Demo User (Amina Rahman)
            </button>
            <Link
              to="/login"
              className="w-full py-2.5 rounded-lg border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50"
            >
              Go to Login Page
            </Link>
            <Link to="/" className="text-xs text-slate-500 hover:text-navy-900 mt-1">
              Return to Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'blood', label: 'My Blood Requests', icon: Droplets },
    { id: 'donor', label: 'My Donor Profile', icon: ShieldCheck },
    { id: 'healthcare', label: 'Healthcare Requests', icon: HeartHandshake },
    { id: 'donations', label: 'My Donations', icon: PackageCheck },
    { id: 'notifications', label: `Notifications${unreadCount ? ` (${unreadCount})` : ''}`, icon: Bell },
    { id: 'profile', label: 'Edit Profile', icon: UserIcon },
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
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
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                    if (item.id === 'profile') {
                      setProfileForm({
                        fullName: user.fullName,
                        phone: user.phone,
                        city: user.city,
                        country: user.country,
                        bloodGroup: user.bloodGroup,
                      });
                    }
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
          <Link
            to="/"
            className="block px-3.5 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Back to Public Site
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-red-300 hover:bg-white/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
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
              User Dashboard · <span className="text-navy-900 font-semibold">{user.fullName}</span>
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs font-mono text-medical-600 font-semibold">
              {user.bloodGroup}
            </span>
            <Link
              to="/request-blood"
              className="px-3.5 py-2 rounded-lg bg-medical-600 text-white text-xs font-semibold hover:bg-medical-700 whitespace-nowrap"
            >
              New Blood Request
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
                  Welcome back, {user.fullName}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  {user.city}, {user.country} · Blood Group {user.bloodGroup} · Simulated User
                  Session
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: 'My Blood Requests', val: myBloodRequests.length },
                  { label: 'Donor Profiles', val: myDonorProfiles.length },
                  { label: 'Healthcare Requests', val: myHealthcareRequests.length },
                  { label: 'Equipment Donations', val: myDonations.length },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <p className="mt-2 font-mono text-3xl font-semibold text-navy-900 tabular-nums">
                      {stat.val}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <section className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-navy-900">Recent Blood Requests</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('blood')}
                      className="text-xs font-semibold text-medical-600"
                    >
                      View all
                    </button>
                  </div>
                  {myBloodRequests.length === 0 ? (
                    <p className="text-sm text-slate-500">No personal blood requests yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {myBloodRequests.slice(0, 3).map((r) => (
                        <div key={r.id} className="py-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-navy-900">
                              {r.bloodGroup} · {r.hospitalName}
                            </p>
                            <p className="text-xs text-slate-500 font-mono">
                              {r.unitsRequired} unit(s) · {r.requiredDate}
                            </p>
                          </div>
                          <RequestStatusLabel status={r.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-navy-900">Notifications</h2>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-semibold text-navy-900 hover:text-medical-600"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {myNotifications.slice(0, 3).map((n) => (
                      <div key={n.id} className="py-3">
                        <p className={`text-sm ${n.read ? 'text-slate-700' : 'font-semibold text-navy-900'}`}>
                          {n.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'blood' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-navy-900">My Blood Requests</h1>
                <Link
                  to="/request-blood"
                  className="px-4 py-2 rounded-lg bg-medical-600 text-white text-xs font-semibold"
                >
                  Submit New
                </Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                {myBloodRequests.length === 0 ? (
                  <div className="p-10 text-center text-sm text-slate-600">
                    You have not submitted any blood requests yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-5 py-3">Patient</th>
                          <th className="px-5 py-3">Group</th>
                          <th className="px-5 py-3">Hospital</th>
                          <th className="px-5 py-3">Urgency</th>
                          <th className="px-5 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {myBloodRequests.map((r) => (
                          <tr key={r.id}>
                            <td className="px-5 py-3.5 font-semibold text-navy-900">{r.patientName}</td>
                            <td className="px-5 py-3.5 font-mono text-medical-600 font-semibold">
                              {r.bloodGroup} ({r.unitsRequired}u)
                            </td>
                            <td className="px-5 py-3.5 text-slate-600">{r.hospitalName}</td>
                            <td className="px-5 py-3.5">
                              <EmergencyLabel level={r.emergencyLevel} />
                            </td>
                            <td className="px-5 py-3.5">
                              <RequestStatusLabel status={r.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'donor' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-navy-900">My Donor Profile</h1>
                <Link
                  to="/become-donor"
                  className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold"
                >
                  Register Donor Profile
                </Link>
              </div>
              {myDonorProfiles.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
                  No donor profile is linked to this account yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {myDonorProfiles.map((d) => (
                    <div key={d.id} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h2 className="text-lg font-bold text-navy-900">{d.fullName}</h2>
                          <p className="text-sm text-slate-600">
                            {d.area}, {d.city} · {d.country}
                          </p>
                        </div>
                        <span className="font-display text-2xl font-bold text-medical-600">
                          {d.bloodGroup}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 font-mono">
                        Last donation: {d.lastDonationDate || 'None logged'} · {d.donationsCount}{' '}
                        recorded
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <AvailabilityLabel status={d.availability} />
                        <select
                          value={d.availability}
                          onChange={(e) =>
                            updateDonorAvailability(d.id, e.target.value as AvailabilityStatus)
                          }
                          aria-label="Update availability"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                        >
                          <option value="Available">Available</option>
                          <option value="Available Soon">Available Soon</option>
                          <option value="Unavailable">Unavailable</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'healthcare' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-navy-900">My Healthcare Requests</h1>
                <Link
                  to="/healthcare-assistance"
                  className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold"
                >
                  Request Assistance
                </Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                {myHealthcareRequests.length === 0 ? (
                  <div className="p-10 text-center text-sm text-slate-600">
                    No healthcare assistance requests submitted yet.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {myHealthcareRequests.map((h) => (
                      <div key={h.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-navy-900">{h.category}</p>
                          <p className="text-xs text-slate-600 mt-1">{h.description}</p>
                          <p className="text-xs font-mono text-slate-400 mt-1">{h.createdAt}</p>
                        </div>
                        <RequestStatusLabel status={h.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'donations' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-navy-900">My Donations</h1>
                <Link
                  to="/donate-equipment"
                  className="px-4 py-2 rounded-lg bg-navy-900 text-white text-xs font-semibold"
                >
                  Donate Equipment
                </Link>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                {myDonations.length === 0 ? (
                  <div className="p-10 text-center text-sm text-slate-600">
                    No equipment donations or medicine referrals recorded yet.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {myDonations.map((d) => (
                      <div key={d.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-navy-900">{d.itemName}</p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {d.itemType} · Qty {d.quantity} · {d.condition}
                          </p>
                        </div>
                        <RequestStatusLabel status={d.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-navy-900">Notifications</h1>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-medical-600 hover:text-medical-700"
                >
                  Mark all as read
                </button>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
                {myNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-5 flex items-start justify-between gap-4 ${
                      n.read ? 'bg-white' : 'bg-red-50/30'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy-900">{n.title}</p>
                      <p className="text-xs text-slate-600 mt-1">{n.message}</p>
                      <p className="text-[11px] font-mono text-slate-400 mt-1.5">{n.date}</p>
                    </div>
                    {!n.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(n.id)}
                        className="text-xs font-semibold text-navy-900 hover:text-medical-600 whitespace-nowrap"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="max-w-xl">
              <h1 className="text-2xl font-bold text-navy-900 mb-5">Edit Profile</h1>
              <form
                onSubmit={handleProfileSave}
                className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">City</label>
                    <input
                      type="text"
                      value={profileForm.city}
                      onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Country
                    </label>
                    <input
                      type="text"
                      value={profileForm.country}
                      onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Blood Group
                  </label>
                  <select
                    value={profileForm.bloodGroup}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bloodGroup: e.target.value as BloodGroup })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-medical-600 focus:outline-none"
                  >
                    {BLOOD_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
