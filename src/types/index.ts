import type { BloodGroup } from '../styles/tokens';

export type AvailabilityStatus = 'Available' | 'Unavailable' | 'Available Soon';
export type EmergencyLevel = 'Standard' | 'Urgent' | 'Critical';
export type RequestStatus = 'Pending' | 'Approved' | 'Completed' | 'Rejected';
export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  bloodGroup: BloodGroup;
  role: UserRole;
  status: 'Active' | 'Suspended';
  createdAt: string;
  isDemo?: boolean;
}

export interface Donor {
  id: string;
  userId?: string;
  fullName: string;
  bloodGroup: BloodGroup;
  age: number;
  gender?: string;
  country: string;
  city: string;
  area: string;
  availability: AvailabilityStatus;
  lastDonationDate: string;
  verified: boolean;
  donationsCount: number;
  consentGranted: boolean;
  isSample?: boolean;
}

export interface DonorContactRequest {
  id: string;
  donorId: string;
  donorName: string;
  bloodGroup: BloodGroup;
  requesterName: string;
  requesterEmail: string;
  requesterPhone: string;
  reason: string;
  requiredDate: string;
  status: RequestStatus;
  createdAt: string;
}

export interface BloodRequest {
  id: string;
  userId?: string;
  patientName: string;
  bloodGroup: BloodGroup;
  hospitalName: string;
  city: string;
  hospitalAddress: string;
  unitsRequired: number;
  requiredDate: string;
  emergencyLevel: EmergencyLevel;
  contactPerson: string;
  phone: string;
  details: string;
  status: RequestStatus;
  createdAt: string;
  isSample?: boolean;
}

export type HealthcareCategory =
  | 'Medicines'
  | 'Wheelchairs'
  | 'Medical Equipment'
  | 'Financial Assistance'
  | 'Hospital Information'
  | 'Medical Transportation'
  | 'General Healthcare Support';

export interface HealthcareRequest {
  id: string;
  userId?: string;
  category: HealthcareCategory;
  applicantName: string;
  phone: string;
  email: string;
  city: string;
  urgency: EmergencyLevel;
  description: string;
  status: RequestStatus;
  createdAt: string;
  isSample?: boolean;
}

export type DonationItemType =
  | 'Wheelchair'
  | 'Walking Stick / Crutches'
  | 'Hospital Bed'
  | 'Monitoring Equipment'
  | 'Approved Medical Aid'
  | 'Medicine Referral (Licensed Program)';

export interface EquipmentDonation {
  id: string;
  userId?: string;
  donorName: string;
  email: string;
  phone: string;
  city: string;
  itemType: DonationItemType;
  itemName: string;
  condition: 'New / Sealed' | 'Gently Used' | 'Refurbished' | 'Unopened (Referral Check)';
  quantity: number;
  expiryDate?: string;
  notes: string;
  status: RequestStatus;
  createdAt: string;
  isMedicineReferral: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'Hospital' | 'Blood Bank' | 'Hospital & Blood Bank';
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  hours: string;
  verified: boolean;
  isAuthorizedBloodProvider: boolean;
  services: string[];
  bloodBankAvailable: boolean;
  emergencyUnit: boolean;
  description: string;
  isSample: true;
}

export interface NotificationItem {
  id: string;
  userId?: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'blood' | 'healthcare' | 'donation' | 'system';
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}
