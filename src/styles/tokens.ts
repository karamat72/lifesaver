export const MEDIA_ASSETS = {
  heroDonation: '/src/assets/images/hero_blood_donation_1798558809239.jpg',
  labScreening: '/src/assets/images/healthcare_lab_screening_1798558809821.jpg',
  communitySupport: '/src/assets/images/community_medical_support_1798558809876.jpg',
  hospitalExterior: '/src/assets/images/hospital_architecture_1798558810181.jpg',
  equipmentRoom: '/src/assets/images/medical_equipment_donation_1798558809811.jpg',
} as const;

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const BLOOD_COMPATIBILITY: Record<
  BloodGroup,
  { canDonateTo: string; canReceiveFrom: string; note: string }
> = {
  'O-': {
    canDonateTo: 'All blood types',
    canReceiveFrom: 'O-',
    note: 'Universal red cell donor used in critical emergency trauma.',
  },
  'O+': {
    canDonateTo: 'O+, A+, B+, AB+',
    canReceiveFrom: 'O+, O-',
    note: 'Most common blood type across emergency surgical centers.',
  },
  'A-': {
    canDonateTo: 'A+, A-, AB+, AB-',
    canReceiveFrom: 'A-, O-',
    note: 'High demand for platelet and red cell donations.',
  },
  'A+': {
    canDonateTo: 'A+, AB+',
    canReceiveFrom: 'A+, A-, O+, O-',
    note: 'Widely needed for routine oncology and cardiac surgeries.',
  },
  'B-': {
    canDonateTo: 'B+, B-, AB+, AB-',
    canReceiveFrom: 'B-, O-',
    note: 'Rare type requiring steady voluntary donor participation.',
  },
  'B+': {
    canDonateTo: 'B+, AB+',
    canReceiveFrom: 'B+, B-, O+, O-',
    note: 'Essential for maternity care and emergency transfusions.',
  },
  'AB-': {
    canDonateTo: 'AB+, AB-',
    canReceiveFrom: 'AB-, A-, B-, O-',
    note: 'Rarest blood group; universal plasma donor.',
  },
  'AB+': {
    canDonateTo: 'AB+',
    canReceiveFrom: 'All blood types',
    note: 'Universal red cell recipient and universal plasma donor.',
  },
};
