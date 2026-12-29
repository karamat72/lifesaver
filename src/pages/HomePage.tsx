import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Heart,
  HeartHandshake,
  MapPin,
  PackagePlus,
  Search,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Users,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { BLOOD_COMPATIBILITY, BLOOD_GROUPS, MEDIA_ASSETS, type BloodGroup } from '../styles/tokens';
import { DEMO_TESTIMONIALS, FAQS } from '../data/seedData';
import { useAppContext } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { donors, bloodRequests, healthcareRequests, hospitals, addContactSubmission } =
    useAppContext();

  const [searchGroup, setSearchGroup] = useState<string>('A+');
  const [searchCity, setSearchCity] = useState<string>('');
  const [searchUrgency, setSearchUrgency] = useState<string>('Any');

  const [selectedGroup, setSelectedGroup] = useState<BloodGroup>('O-');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const urgentRequests = useMemo(
    () =>
      [...bloodRequests]
        .filter((r) => r.status === 'Pending' || r.status === 'Approved')
        .slice(0, 3),
    [bloodRequests]
  );

  const latestUrgent = urgentRequests[0] ?? bloodRequests[0];

  const featuredHospitals = useMemo(
    () => hospitals.filter((h) => h.verified && h.isAuthorizedBloodProvider).slice(0, 3),
    [hospitals]
  );

  const completedLives = useMemo(() => {
    const completed = bloodRequests.filter((r) => r.status === 'Completed').length;
    return completed * 3 + donors.reduce((sum, d) => sum + d.donationsCount, 0);
  }, [bloodRequests, donors]);

  const fulfillmentRate = useMemo(() => {
    if (!bloodRequests.length) return 0;
    const active = bloodRequests.filter(
      (r) => r.status === 'Completed' || r.status === 'Approved'
    ).length;
    return Math.round((active / bloodRequests.length) * 100);
  }, [bloodRequests]);

  const donorCountByGroup = useMemo(() => {
    const map: Record<string, number> = {};
    BLOOD_GROUPS.forEach((g) => (map[g] = 0));
    donors.forEach((d) => {
      if (d.availability === 'Available') map[d.bloodGroup] = (map[d.bloodGroup] ?? 0) + 1;
    });
    return map;
  }, [donors]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchGroup && searchGroup !== 'All') params.set('group', searchGroup);
    if (searchCity.trim()) params.set('city', searchCity.trim());
    if (searchUrgency === 'Urgent' || searchUrgency === 'Critical') {
      params.set('availability', 'Available');
    }
    navigate(`/find-blood?${params.toString()}`);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setContactError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setContactError('');
    addContactSubmission({
      fullName: contactForm.fullName.trim(),
      email: contactForm.email.trim(),
      subject: contactForm.subject.trim() || 'General Inquiry',
      message: contactForm.message.trim(),
    });
    setContactForm({ fullName: '', email: '', subject: '', message: '' });
    setContactSent(true);
  };

  const compat = BLOOD_COMPATIBILITY[selectedGroup];

  return (
    <div className="bg-slate-50">
      {/* 1. Bright Split Hero with Rose Curve Wash & Inline Donor Search Card */}
      <section className="relative bg-gradient-to-br from-[#FFF5F5] via-white to-[#F8FAFC] overflow-hidden border-b border-slate-200/70">
        {/* Soft architectural rose swoop matching mockup */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] w-[640px] h-[640px] rounded-full bg-red-100/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-8%] w-[520px] h-[520px] rounded-full bg-rose-100/40 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy & Inline Search */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-medical-600 px-3.5 py-1.5 rounded-full">
                <Heart className="w-3.5 h-3.5 fill-white" />
                <span>Trusted Blood Donation &amp; Healthcare Network</span>
              </p>

              <h1 className="text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-navy-900">
                One Drop of Your Blood Can <span className="text-medical-600">Save a Life</span>
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-lg">
                Find blood when you need it. Donate voluntarily to support patients. Access
                healthcare assistance and hospital guidance — all in one trusted place.
              </p>

              {/* Inline Donor Search Bar Card */}
              <form
                onSubmit={handleHeroSearch}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(23,37,84,0.12)] p-4 sm:p-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="hero-group"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      Blood Group
                    </label>
                    <select
                      id="hero-group"
                      value={searchGroup}
                      onChange={(e) => setSearchGroup(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-medical-600 focus:border-medical-600 focus:bg-white focus:outline-none"
                    >
                      <option value="All">All</option>
                      {BLOOD_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="hero-city"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      City / Area
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-medical-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="hero-city"
                        type="text"
                        value={searchCity}
                        onChange={(e) => setSearchCity(e.target.value)}
                        placeholder="e.g. London"
                        className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-navy-900 focus:border-medical-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="hero-urgency"
                      className="block text-xs font-semibold text-navy-900 mb-1.5"
                    >
                      Urgency
                    </label>
                    <select
                      id="hero-urgency"
                      value={searchUrgency}
                      onChange={(e) => setSearchUrgency(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-sm text-navy-900 focus:border-medical-600 focus:bg-white focus:outline-none"
                    >
                      <option value="Any">Any</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-medical-600 text-white text-sm font-semibold hover:bg-medical-700 transition-colors whitespace-nowrap px-3"
                    >
                      <Search className="w-4 h-4 shrink-0" />
                      <span>Search Donors</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Trust Strip under search card */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-navy-900">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-navy-700" />
                  <span>Verified Sample Donors</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-navy-700" />
                  <span>Privacy-First Contact</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-navy-700" />
                  <span>100% Free for Patients</span>
                </span>
                <span className="text-slate-500 font-normal">
                  · {donors.length} demo profiles ready
                </span>
              </div>
            </motion.div>

            {/* Right Bright Photography + Clean Floating Context Cards */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-white shadow-[0_24px_60px_-20px_rgba(23,37,84,0.22)] aspect-[4/3] sm:aspect-[16/11] bg-slate-100">
                <SafeImage
                  src={MEDIA_ASSETS.heroDonation}
                  alt="Compassionate nurse attending a smiling voluntary blood donor in a modern clinic"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Voluntary Blood Donation"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/20 via-transparent to-transparent"
                />
              </div>

              {/* Floating Top-Right Urgent Request Card */}
              {latestUrgent && (
                <Link
                  to="/request-blood"
                  className="hidden sm:flex absolute top-5 right-5 items-center gap-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-lg px-4 py-3 hover:border-medical-500 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <Droplets className="w-5 h-5 text-medical-600" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-navy-900">Urgent Request</p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      <span className="font-semibold text-medical-600">
                        {latestUrgent.bloodGroup}
                      </span>{' '}
                      Needed in {latestUrgent.city}
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      {latestUrgent.unitsRequired} unit(s) · {latestUrgent.emergencyLevel}
                    </p>
                  </div>
                </Link>
              )}

              {/* Floating Bottom-Left Lives Supported Card */}
              <div className="hidden sm:block absolute bottom-5 left-5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-lg px-5 py-3.5">
                <p className="text-xs font-medium text-slate-600">Lives Supported (Demo)</p>
                <p className="font-display text-2xl font-extrabold text-medical-600 tabular-nums mt-0.5">
                  {completedLives}+
                </p>
                <svg
                  viewBox="0 0 110 22"
                  className="w-24 h-5 mt-1"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 18L22 14L38 16L58 8L78 10L108 3"
                    stroke="#DC2626"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Floating Bottom-Right Voluntary Kindness Card */}
              <div className="hidden sm:flex absolute bottom-5 right-5 items-center gap-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200/80 shadow-lg px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-emerald-700" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-navy-900">Voluntary Donation</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    One gift can support up to 3 lives
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 4-Column Quick Action Cards Row */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link
              to="/request-blood"
              className="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-red-200 transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-medical-600" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-navy-900">I Need Blood</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Find sample donors nearby or post an urgent hospital request.
                </p>
                <p className="mt-3 text-xs font-semibold text-medical-600 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Request Blood</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </div>
            </Link>

            <Link
              to="/become-donor"
              className="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-red-200 transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6 text-medical-600" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-navy-900">Donate Blood</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Donate voluntarily to help patients in critical emergencies.
                </p>
                <p className="mt-3 text-xs font-semibold text-medical-600 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Donate Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </div>
            </Link>

            <Link
              to="/donate-equipment"
              className="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-amber-200 transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <PackagePlus className="w-6 h-6 text-amber-600" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-navy-900">Donate Equipment</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Offer wheelchairs, aids, or refer sealed medicines safely.
                </p>
                <p className="mt-3 text-xs font-semibold text-amber-700 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Offer Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </div>
            </Link>

            <Link
              to="/healthcare-assistance"
              className="group rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Stethoscope className="w-6 h-6 text-navy-700" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-navy-900">Health Related Help</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Request mobility aids, transport, hospital info &amp; referrals.
                </p>
                <p className="mt-3 text-xs font-semibold text-navy-700 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Get Health Help</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. How Lifesaver Works + Dark Navy Stats Card Row */}
      <section
        id="how-it-works"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 4-step Horizontal Process */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-wider text-medical-600">Simple Process</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              How Lifesaver Works
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Coordinating help has never been clearer or safer.
            </p>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {[
                {
                  step: '1',
                  title: 'Search or Register',
                  desc: 'Find blood or create a donor profile in minutes.',
                  icon: Search,
                },
                {
                  step: '2',
                  title: 'Get Matched',
                  desc: 'Send privacy-first requests to nearby donors.',
                  icon: Smartphone,
                },
                {
                  step: '3',
                  title: 'Donate / Receive',
                  desc: 'Safe screening at authorized hospitals.',
                  icon: Droplets,
                },
                {
                  step: '4',
                  title: 'Save a Life',
                  desc: 'One donation can support up to 3 lives.',
                  icon: Heart,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-medical-600 text-white text-xs font-bold font-mono tabular-nums shrink-0">
                        {item.step}
                      </span>
                      <Icon className="w-5 h-5 text-medical-600 shrink-0" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-sm font-bold text-navy-900 leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Dark Navy Rounded Statistics Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-navy-900 text-white p-7 sm:p-9 shadow-md">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div>
                  <Heart className="w-6 h-6 text-red-400 mx-auto mb-2.5" strokeWidth={1.75} />
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                    {completedLives}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Lives Supported</p>
                </div>
                <div>
                  <ShieldCheck className="w-6 h-6 text-red-400 mx-auto mb-2.5" strokeWidth={1.75} />
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                    {donors.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Sample Donors</p>
                </div>
                <div>
                  <Building2 className="w-6 h-6 text-red-400 mx-auto mb-2.5" strokeWidth={1.75} />
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                    {hospitals.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Hospitals Listed</p>
                </div>
                <div>
                  <HeartHandshake className="w-6 h-6 text-red-400 mx-auto mb-2.5" strokeWidth={1.75} />
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
                    {fulfillmentRate}%
                  </p>
                  <p className="mt-1 text-xs text-slate-300">Active / Handled</p>
                </div>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-center text-[11px] text-slate-300">
                Live metrics computed from local demo data · {healthcareRequests.length} healthcare
                assistance requests active
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Urgent Blood Requests + Health Help & Wellness Split Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Urgent Blood Requests Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-navy-900">Urgent Blood Requests</h2>
                <span className="text-xs font-semibold text-medical-600">Demo Queue</span>
              </div>
              <Link
                to="/request-blood"
                className="text-xs font-semibold text-navy-900 hover:text-medical-600 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100 flex-1">
              {urgentRequests.map((req) => (
                <div
                  key={req.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-lg bg-medical-600 text-white flex items-center justify-center shrink-0">
                      <span className="font-display text-sm font-extrabold tabular-nums">
                        {req.bloodGroup}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-navy-900 truncate">
                        {req.patientName} — {req.unitsRequired} unit{req.unitsRequired > 1 ? 's' : ''}
                      </p>
                      <p className="text-xs text-slate-600 truncate">
                        {req.hospitalName}, {req.city}
                      </p>
                      <p className="text-[11px] font-mono text-slate-400 mt-0.5 tabular-nums">
                        Needed {req.requiredDate} · {req.emergencyLevel}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/request-blood"
                    className="px-3.5 py-2 rounded-lg bg-medical-600 text-white text-xs font-semibold hover:bg-medical-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Respond
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Health Help & Support Card with 3 Thumbnail Tiles */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-bold text-navy-900">Health Help &amp; Support</h2>
              <Link
                to="/healthcare-assistance"
                className="text-xs font-semibold text-navy-900 hover:text-medical-600 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
              <Link to="/hospitals" className="group block">
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={MEDIA_ASSETS.labScreening}
                    alt="Clinical blood typing and hospital lab screening"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackTitle="Screening & Hospitals"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-navy-900 group-hover:text-medical-600 transition-colors">
                  Authorized Blood Banks
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  View sample hospital screening &amp; hours
                </p>
              </Link>

              <Link to="/healthcare-assistance" className="group block">
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={MEDIA_ASSETS.communitySupport}
                    alt="Healthcare volunteer helping a senior patient in a wheelchair"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackTitle="Mobility & Care Assistance"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-navy-900 group-hover:text-medical-600 transition-colors">
                  Mobility &amp; Patient Aid
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Wheelchairs, transport &amp; financial referrals
                </p>
              </Link>

              <Link to="/donate-equipment" className="group block">
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={MEDIA_ASSETS.equipmentRoom}
                    alt="Clean hospital logistics room with donated wheelchairs and medical aids"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackTitle="Equipment Donations"
                  />
                </div>
                <h3 className="mt-3 text-sm font-bold text-navy-900 group-hover:text-medical-600 transition-colors">
                  Equipment Donations
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Donate aids or refer sealed medicines
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Blood Group Compatibility Matrix */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Explore by Blood Group
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Check general red cell compatibility and filter available sample donors instantly.
              </p>
            </div>
            <Link
              to="/find-blood"
              className="text-sm font-semibold text-medical-600 hover:text-medical-700 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Full Donor Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {BLOOD_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`flex flex-col items-center justify-center rounded-xl py-4 px-2 border transition-colors ${
                    active
                      ? 'bg-medical-600 border-medical-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-navy-900 hover:border-medical-500 hover:bg-red-50/40'
                  }`}
                >
                  <span className="font-display text-xl font-bold tabular-nums">{group}</span>
                  <span
                    className={`mt-1 text-[11px] tabular-nums ${
                      active ? 'text-red-100' : 'text-slate-500'
                    }`}
                  >
                    {donorCountByGroup[group] ?? 0} ready
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1 text-sm">
              <div>
                <p className="text-xs text-slate-500">Selected Blood Group</p>
                <p className="font-display text-xl font-bold text-medical-600 mt-0.5">
                  {selectedGroup}
                </p>
                <p className="text-xs text-slate-600 mt-1">{compat.note}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Can Donate Red Cells To</p>
                <p className="font-semibold text-navy-900 mt-1">{compat.canDonateTo}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Can Receive Red Cells From</p>
                <p className="font-semibold text-navy-900 mt-1">{compat.canReceiveFrom}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/find-blood?group=${encodeURIComponent(selectedGroup)}`)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-medical-600 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Find {selectedGroup} Donors</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Featured Verified Hospitals & Demo Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Featured Hospitals &amp; Blood Banks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Sample demonstration directory entries representing authorized blood providers.
              </p>
            </div>
            <Link
              to="/hospitals"
              className="text-sm font-semibold text-navy-900 hover:text-medical-600 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredHospitals.map((hospital) => (
              <div
                key={hospital.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                    <span>{hospital.type}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Sample Verified
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-navy-900">{hospital.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {hospital.city}, {hospital.country}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    {hospital.services.slice(0, 3).join(' · ')}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-600">{hospital.phone}</span>
                  <Link to="/hospitals" className="font-semibold text-medical-600">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="rounded-2xl bg-navy-950 text-white p-8 sm:p-10">
          <div className="max-w-xl mb-8">
            <h2 className="text-2xl font-bold">Community Stories (Demo Content)</h2>
            <p className="mt-1 text-sm text-slate-300">
              Clearly labelled illustrative stories demonstrating donor, patient, and hospital
              coordination.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEMO_TESTIMONIALS.map((story) => (
              <figure
                key={story.id}
                className="border-t border-white/15 pt-5 flex flex-col justify-between"
              >
                <blockquote className="text-sm text-slate-100 leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <p className="text-sm font-semibold text-white">{story.name}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{story.organization}</p>
                  <p className="text-xs font-mono text-red-300 mt-1.5">{story.metric}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ & Contact Form */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div id="faq" className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 mb-2">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Medical safety policies, privacy rules, and demonstration details.
              </p>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-sm sm:text-base font-semibold text-navy-900">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-medical-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="contact" className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <h2 className="text-xl font-bold text-navy-900">Contact Support</h2>
                <p className="mt-1 text-xs text-slate-600 mb-5">
                  Send a message to the local demo coordination desk (persisted in localStorage).
                </p>

                {contactSent && (
                  <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800">
                    Message saved locally. Thank you for reaching out.
                  </div>
                )}
                {contactError && (
                  <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-800">
                    {contactError}
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-3.5" noValidate>
                  <input
                    type="text"
                    value={contactForm.fullName}
                    onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                    placeholder="Full Name"
                    aria-label="Full Name"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Subject"
                    aria-label="Subject"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="How can we help?"
                    aria-label="Message"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-medical-600 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-medical-600 text-white py-2.5 text-sm font-semibold hover:bg-medical-700 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
