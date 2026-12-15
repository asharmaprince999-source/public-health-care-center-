/**
 * MediSlot Central Application Configuration
 * All branding, contact info, and system defaults are centralized here.
 */

export const APP_CONFIG = {
  name: 'Public Health Care Center',
  tagline: 'Paralysis, Nerve Disease & Specialized Care Appointment Scheduling',
  description:
    'Public Health Care Center, founded by Dr. G. P. Sharma in Dubey Khareya Bazar, Gopalganj, Bihar, offers compassionate care with over 35 years of medical experience in paralysis and nerve-related diseases.',
  supportEmail: 'support@medislot.health',
  emergencyPhone: '9955663551',
  address: 'Dubey Khareya Bazar, Gopalganj, Bihar 841437',
  mapUrl: 'https://maps.app.goo.gl/FstpP6bUNAGEfsuz5',
  version: '1.0.0',
  currency: '₹',
  currencyCode: 'INR',
  slotIntervalOptions: [15, 20, 30, 45, 60] as const,
  specializations: [
    'All Specializations',
    'Paralysis and Nerve Disease Specialist',
    'Paralysis Specialist',
    'Polio and Paralysis Specialist',
    'Gastroenterologist',
    'Gastroenterology',
    'General Physician',
    'Dermatologist',
    'Pediatrician',
    'Dentist',
  ] as const,
};

export type Specialization = (typeof APP_CONFIG.specializations)[number];
