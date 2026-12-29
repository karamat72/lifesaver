import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEED_BLOOD_REQUESTS,
  SEED_DONATIONS,
  SEED_DONORS,
  SEED_HEALTHCARE_REQUESTS,
  SEED_HOSPITALS,
  SEED_NOTIFICATIONS,
  SEED_USERS,
} from '../data/seedData';
import type {
  AvailabilityStatus,
  BloodRequest,
  ContactSubmission,
  Donor,
  DonorContactRequest,
  EquipmentDonation,
  HealthcareRequest,
  Hospital,
  NotificationItem,
  RequestStatus,
  ToastMessage,
  User,
} from '../types';

const STORAGE_KEY = 'lifesaver_platform_state_v1';

interface PersistedState {
  users: User[];
  donors: Donor[];
  bloodRequests: BloodRequest[];
  healthcareRequests: HealthcareRequest[];
  donations: EquipmentDonation[];
  hospitals: Hospital[];
  contactRequests: DonorContactRequest[];
  notifications: NotificationItem[];
  contactSubmissions: ContactSubmission[];
  currentUserId: string | null;
}

const getInitialState = (): PersistedState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : SEED_USERS,
        donors: Array.isArray(parsed.donors) ? parsed.donors : SEED_DONORS,
        bloodRequests: Array.isArray(parsed.bloodRequests) ? parsed.bloodRequests : SEED_BLOOD_REQUESTS,
        healthcareRequests: Array.isArray(parsed.healthcareRequests)
          ? parsed.healthcareRequests
          : SEED_HEALTHCARE_REQUESTS,
        donations: Array.isArray(parsed.donations) ? parsed.donations : SEED_DONATIONS,
        hospitals: Array.isArray(parsed.hospitals) && parsed.hospitals.length ? parsed.hospitals : SEED_HOSPITALS,
        contactRequests: Array.isArray(parsed.contactRequests) ? parsed.contactRequests : [],
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : SEED_NOTIFICATIONS,
        contactSubmissions: Array.isArray(parsed.contactSubmissions) ? parsed.contactSubmissions : [],
        currentUserId: parsed.currentUserId ?? null,
      };
    }
  } catch {
    // Fallback to clean seed state if localStorage is unavailable or corrupt
  }
  return {
    users: SEED_USERS,
    donors: SEED_DONORS,
    bloodRequests: SEED_BLOOD_REQUESTS,
    healthcareRequests: SEED_HEALTHCARE_REQUESTS,
    donations: SEED_DONATIONS,
    hospitals: SEED_HOSPITALS,
    contactRequests: [],
    notifications: SEED_NOTIFICATIONS,
    contactSubmissions: [],
    currentUserId: null,
  };
};

interface AppContextValue {
  users: User[];
  donors: Donor[];
  bloodRequests: BloodRequest[];
  healthcareRequests: HealthcareRequest[];
  donations: EquipmentDonation[];
  hospitals: Hospital[];
  contactRequests: DonorContactRequest[];
  notifications: NotificationItem[];
  contactSubmissions: ContactSubmission[];
  currentUser: User | null;
  toasts: ToastMessage[];
  addToast: (title: string, variant?: ToastMessage['variant'], description?: string) => void;
  dismissToast: (id: string) => void;

  // Auth (simulated frontend demonstration)
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: User };
  loginAsDemo: (role: 'user' | 'admin') => User;
  signup: (payload: Omit<User, 'id' | 'role' | 'status' | 'createdAt'> & { password: string }) => {
    ok: boolean;
    error?: string;
  };
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'fullName' | 'phone' | 'city' | 'country' | 'bloodGroup'>>) => void;

  // Domain actions
  addDonor: (donor: Omit<Donor, 'id' | 'verified' | 'donationsCount'>) => Donor;
  updateDonorVerification: (id: string, verified: boolean) => void;
  updateDonorAvailability: (id: string, availability: AvailabilityStatus) => void;
  deleteDonor: (id: string) => void;

  addDonorContactRequest: (payload: Omit<DonorContactRequest, 'id' | 'status' | 'createdAt'>) => void;

  addBloodRequest: (payload: Omit<BloodRequest, 'id' | 'status' | 'createdAt'>) => BloodRequest;
  updateBloodRequestStatus: (id: string, status: RequestStatus) => void;
  deleteBloodRequest: (id: string) => void;

  addHealthcareRequest: (payload: Omit<HealthcareRequest, 'id' | 'status' | 'createdAt'>) => HealthcareRequest;
  updateHealthcareRequestStatus: (id: string, status: RequestStatus) => void;

  addDonation: (payload: Omit<EquipmentDonation, 'id' | 'status' | 'createdAt'>) => EquipmentDonation;
  updateDonationStatus: (id: string, status: RequestStatus) => void;

  toggleHospitalVerification: (id: string) => void;
  toggleUserStatus: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addContactSubmission: (payload: Omit<ContactSubmission, 'id' | 'createdAt'>) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const todayISO = () => new Date().toISOString().slice(0, 10);
const makeId = (prefix: string) => `${prefix}-${Date.now().toString(36).slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(getInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, variant: ToastMessage['variant'] = 'success', description?: string) => {
      const id = makeId('tst');
      setToasts((prev) => [...prev, { id, title, variant, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId]
  );

  const login = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || password.trim().length < 6) {
        return { ok: false, error: 'Please enter a valid email and password (min 6 characters).' };
      }
      const existing = state.users.find((u) => u.email.toLowerCase() === normalized);
      if (!existing) {
        return {
          ok: false,
          error: 'No demo account matched that email. Try user@lifesaver.demo, admin@lifesaver.demo, or Sign Up.',
        };
      }
      if (existing.status === 'Suspended') {
        return { ok: false, error: 'This demo account is currently suspended by an administrator.' };
      }
      setState((prev) => ({ ...prev, currentUserId: existing.id }));
      addToast(`Welcome back, ${existing.fullName}`, 'success', 'Signed in to simulated demo session.');
      return { ok: true, user: existing };
    },
    [state.users, addToast]
  );

  const loginAsDemo = useCallback(
    (role: 'user' | 'admin') => {
      const target =
        state.users.find((u) => u.role === role && u.isDemo) ??
        (role === 'admin' ? SEED_USERS[1] : SEED_USERS[0]);
      setState((prev) => ({
        ...prev,
        users: prev.users.some((u) => u.id === target.id) ? prev.users : [...prev.users, target],
        currentUserId: target.id,
      }));
      addToast(
        role === 'admin' ? 'Demo Admin session started' : 'Demo User session started',
        'info',
        `Signed in as ${target.fullName} (simulated authentication).`
      );
      return target;
    },
    [state.users, addToast]
  );

  const signup = useCallback(
    (payload: Omit<User, 'id' | 'role' | 'status' | 'createdAt'> & { password: string }) => {
      const normalized = payload.email.trim().toLowerCase();
      if (state.users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists in local demo storage.' };
      }
      const newUser: User = {
        id: makeId('usr'),
        fullName: payload.fullName.trim(),
        email: normalized,
        phone: payload.phone.trim(),
        city: payload.city.trim(),
        country: payload.country.trim(),
        bloodGroup: payload.bloodGroup,
        role: 'user',
        status: 'Active',
        createdAt: todayISO(),
        isDemo: true,
      };
      setState((prev) => ({
        ...prev,
        users: [newUser, ...prev.users],
        currentUserId: newUser.id,
        notifications: [
          {
            id: makeId('ntf'),
            userId: newUser.id,
            title: 'Account Created (Demo)',
            message: 'Welcome to LIFESAVER. Your profile is saved locally in your browser.',
            date: todayISO(),
            read: false,
            type: 'system',
          },
          ...prev.notifications,
        ],
      }));
      addToast('Account created successfully', 'success', 'You are now signed in to the demo dashboard.');
      return { ok: true };
    },
    [state.users, addToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    addToast('Signed out', 'info', 'Your demo session has ended.');
  }, [addToast]);

  const updateProfile = useCallback(
    (updates: Partial<Pick<User, 'fullName' | 'phone' | 'city' | 'country' | 'bloodGroup'>>) => {
      if (!state.currentUserId) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === prev.currentUserId ? { ...u, ...updates } : u)),
      }));
      addToast('Profile updated', 'success', 'Changes saved to localStorage.');
    },
    [state.currentUserId, addToast]
  );

  const addDonor = useCallback(
    (payload: Omit<Donor, 'id' | 'verified' | 'donationsCount'>) => {
      const donor: Donor = {
        ...payload,
        id: makeId('dnr'),
        userId: payload.userId ?? state.currentUserId ?? undefined,
        verified: false,
        donationsCount: payload.lastDonationDate ? 1 : 0,
        isSample: false,
      };
      setState((prev) => ({
        ...prev,
        donors: [donor, ...prev.donors],
        notifications: [
          {
            id: makeId('ntf'),
            userId: state.currentUserId ?? undefined,
            title: 'Donor Registration Received',
            message: `${donor.fullName} (${donor.bloodGroup}) is now listed in the local demo donor directory.`,
            date: todayISO(),
            read: false,
            type: 'blood',
          },
          ...prev.notifications,
        ],
      }));
      addToast('Donor registered', 'success', `${donor.fullName} (${donor.bloodGroup}) added to Find Blood.`);
      return donor;
    },
    [state.currentUserId, addToast]
  );

  const updateDonorVerification = useCallback(
    (id: string, verified: boolean) => {
      setState((prev) => ({
        ...prev,
        donors: prev.donors.map((d) => (d.id === id ? { ...d, verified } : d)),
      }));
      addToast(verified ? 'Donor marked verified (demo)' : 'Verification removed', 'info');
    },
    [addToast]
  );

  const updateDonorAvailability = useCallback(
    (id: string, availability: AvailabilityStatus) => {
      setState((prev) => ({
        ...prev,
        donors: prev.donors.map((d) => (d.id === id ? { ...d, availability } : d)),
      }));
      addToast('Availability updated', 'success', `Status set to ${availability}.`);
    },
    [addToast]
  );

  const deleteDonor = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        donors: prev.donors.filter((d) => d.id !== id),
      }));
      addToast('Donor record removed', 'info');
    },
    [addToast]
  );

  const addDonorContactRequest = useCallback(
    (payload: Omit<DonorContactRequest, 'id' | 'status' | 'createdAt'>) => {
      const record: DonorContactRequest = {
        ...payload,
        id: makeId('dcr'),
        status: 'Pending',
        createdAt: todayISO(),
      };
      setState((prev) => ({
        ...prev,
        contactRequests: [record, ...prev.contactRequests],
        notifications: [
          {
            id: makeId('ntf'),
            userId: state.currentUserId ?? undefined,
            title: 'Contact Request Sent',
            message: `Private contact request sent for ${payload.donorName} (${payload.bloodGroup}). Awaiting donor consent.`,
            date: todayISO(),
            read: false,
            type: 'blood',
          },
          ...prev.notifications,
        ],
      }));
      addToast(
        'Contact request submitted',
        'success',
        'Private contact details remain hidden until the donor consents.'
      );
    },
    [state.currentUserId, addToast]
  );

  const addBloodRequest = useCallback(
    (payload: Omit<BloodRequest, 'id' | 'status' | 'createdAt'>) => {
      const req: BloodRequest = {
        ...payload,
        id: makeId('req'),
        userId: payload.userId ?? state.currentUserId ?? undefined,
        status: 'Pending',
        createdAt: todayISO(),
        isSample: false,
      };
      setState((prev) => ({
        ...prev,
        bloodRequests: [req, ...prev.bloodRequests],
        notifications: [
          {
            id: makeId('ntf'),
            userId: state.currentUserId ?? undefined,
            title: `Blood Request Submitted (${req.bloodGroup})`,
            message: `${req.unitsRequired} unit(s) requested for ${req.hospitalName}, ${req.city}.`,
            date: todayISO(),
            read: false,
            type: 'blood',
          },
          ...prev.notifications,
        ],
      }));
      addToast('Blood request posted', 'success', `${req.emergencyLevel} request saved locally.`);
      return req;
    },
    [state.currentUserId, addToast]
  );

  const updateBloodRequestStatus = useCallback(
    (id: string, status: RequestStatus) => {
      setState((prev) => ({
        ...prev,
        bloodRequests: prev.bloodRequests.map((r) => (r.id === id ? { ...r, status } : r)),
        notifications: [
          {
            id: makeId('ntf'),
            title: 'Blood Request Updated',
            message: `Request ${id} status changed to ${status}.`,
            date: todayISO(),
            read: false,
            type: 'blood',
          },
          ...prev.notifications,
        ],
      }));
      addToast(`Request marked ${status}`, 'success');
    },
    [addToast]
  );

  const deleteBloodRequest = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        bloodRequests: prev.bloodRequests.filter((r) => r.id !== id),
      }));
      addToast('Blood request deleted', 'info');
    },
    [addToast]
  );

  const addHealthcareRequest = useCallback(
    (payload: Omit<HealthcareRequest, 'id' | 'status' | 'createdAt'>) => {
      const req: HealthcareRequest = {
        ...payload,
        id: makeId('hcr'),
        userId: payload.userId ?? state.currentUserId ?? undefined,
        status: 'Pending',
        createdAt: todayISO(),
        isSample: false,
      };
      setState((prev) => ({
        ...prev,
        healthcareRequests: [req, ...prev.healthcareRequests],
        notifications: [
          {
            id: makeId('ntf'),
            userId: state.currentUserId ?? undefined,
            title: 'Healthcare Support Request Created',
            message: `${req.category} assistance request logged for ${req.city}.`,
            date: todayISO(),
            read: false,
            type: 'healthcare',
          },
          ...prev.notifications,
        ],
      }));
      addToast('Assistance request submitted', 'success', `${req.category} request saved.`);
      return req;
    },
    [state.currentUserId, addToast]
  );

  const updateHealthcareRequestStatus = useCallback(
    (id: string, status: RequestStatus) => {
      setState((prev) => ({
        ...prev,
        healthcareRequests: prev.healthcareRequests.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
      addToast(`Healthcare request marked ${status}`, 'success');
    },
    [addToast]
  );

  const addDonation = useCallback(
    (payload: Omit<EquipmentDonation, 'id' | 'status' | 'createdAt'>) => {
      const donation: EquipmentDonation = {
        ...payload,
        id: makeId('don'),
        userId: payload.userId ?? state.currentUserId ?? undefined,
        status: 'Pending',
        createdAt: todayISO(),
      };
      setState((prev) => ({
        ...prev,
        donations: [donation, ...prev.donations],
        notifications: [
          {
            id: makeId('ntf'),
            userId: state.currentUserId ?? undefined,
            title: donation.isMedicineReferral ? 'Medicine Referral Logged' : 'Equipment Donation Logged',
            message: `${donation.itemName} (${donation.quantity}x) queued for review.`,
            date: todayISO(),
            read: false,
            type: 'donation',
          },
          ...prev.notifications,
        ],
      }));
      addToast(
        donation.isMedicineReferral ? 'Medicine referral submitted' : 'Equipment donation submitted',
        'success'
      );
      return donation;
    },
    [state.currentUserId, addToast]
  );

  const updateDonationStatus = useCallback(
    (id: string, status: RequestStatus) => {
      setState((prev) => ({
        ...prev,
        donations: prev.donations.map((d) => (d.id === id ? { ...d, status } : d)),
      }));
      addToast(`Donation marked ${status}`, 'success');
    },
    [addToast]
  );

  const toggleHospitalVerification = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        hospitals: prev.hospitals.map((h) => (h.id === id ? { ...h, verified: !h.verified } : h)),
      }));
      addToast('Hospital demo verification updated', 'info');
    },
    [addToast]
  );

  const toggleUserStatus = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
        ),
      }));
      addToast('User status updated', 'info');
    },
    [addToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    addToast('All notifications marked read', 'info');
  }, [addToast]);

  const addContactSubmission = useCallback(
    (payload: Omit<ContactSubmission, 'id' | 'createdAt'>) => {
      const submission: ContactSubmission = {
        ...payload,
        id: makeId('msg'),
        createdAt: todayISO(),
      };
      setState((prev) => ({
        ...prev,
        contactSubmissions: [submission, ...prev.contactSubmissions],
      }));
      addToast('Message sent', 'success', 'Thank you for contacting LIFESAVER (saved locally).');
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      users: SEED_USERS,
      donors: SEED_DONORS,
      bloodRequests: SEED_BLOOD_REQUESTS,
      healthcareRequests: SEED_HEALTHCARE_REQUESTS,
      donations: SEED_DONATIONS,
      hospitals: SEED_HOSPITALS,
      contactRequests: [],
      notifications: SEED_NOTIFICATIONS,
      contactSubmissions: [],
      currentUserId: state.currentUserId,
    });
    addToast('Demo data restored', 'info', 'All sample records reset to defaults.');
  }, [state.currentUserId, addToast]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      currentUser,
      toasts,
      addToast,
      dismissToast,
      login,
      loginAsDemo,
      signup,
      logout,
      updateProfile,
      addDonor,
      updateDonorVerification,
      updateDonorAvailability,
      deleteDonor,
      addDonorContactRequest,
      addBloodRequest,
      updateBloodRequestStatus,
      deleteBloodRequest,
      addHealthcareRequest,
      updateHealthcareRequestStatus,
      addDonation,
      updateDonationStatus,
      toggleHospitalVerification,
      toggleUserStatus,
      markNotificationRead,
      markAllNotificationsRead,
      addContactSubmission,
      resetDemoData,
    }),
    [
      state,
      currentUser,
      toasts,
      addToast,
      dismissToast,
      login,
      loginAsDemo,
      signup,
      logout,
      updateProfile,
      addDonor,
      updateDonorVerification,
      updateDonorAvailability,
      deleteDonor,
      addDonorContactRequest,
      addBloodRequest,
      updateBloodRequestStatus,
      deleteBloodRequest,
      addHealthcareRequest,
      updateHealthcareRequestStatus,
      addDonation,
      updateDonationStatus,
      toggleHospitalVerification,
      toggleUserStatus,
      markNotificationRead,
      markAllNotificationsRead,
      addContactSubmission,
      resetDemoData,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
};
