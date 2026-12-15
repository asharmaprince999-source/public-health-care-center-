/**
 * Centralized Verified Doctor Profile & Clinic Configuration
 * 
 * Strict Single Source of Truth for Dr. G.P Sharma.
 * All pages (Homepage, Doctor Card, Doctor Details Page, Booking Page, Admin Portal)
 * reference this data to ensure 100% consistency without duplication.
 */

export interface ExperiencePosition {
  institution: string;
  role?: string;
}

export interface ClinicTiming {
  days: string;
  time: string;
}

export interface ExpertiseItem {
  title: string;
  hindi: string;
}

export interface DoctorProfileData {
  id: string;
  name: string;
  designation: string;
  title: string;
  specialty: string;
  department: string;
  qualifications: string[];
  qualificationDisplay: string;
  registrationNumber: string;
  experience: string;
  experienceYears: number;
  languages: string[];
  languagesDisplay: string;
  languagesStatsDisplay: string;
  currentPosition: string;
  currentPositionRole: string;
  currentPositionHospital: string;
  currentPositionStatement: string;
  about: string;
  expertise: ExpertiseItem[];
  experienceHistory: ExperiencePosition[];
  memberships: string[];
  clinic: {
    name: string;
    branding: string;
    address: string;
    mapUrl: string;
    timings: ClinicTiming[];
    phone: string;
  };
  quickStats: {
    value: string;
    label: string;
  }[];
  image: string;
  consultationFee: number;
}

export const DOCTOR_PROFILE: DoctorProfileData = {
  id: 'doc-dr-gp-sharma',
  name: 'Dr. G.P Sharma',
  designation: 'Paralysis and Nerve Disease Specialist',
  title: 'Paralysis and Nerve Disease Specialist',
  specialty: 'Paralysis and Nerve Disease Specialist',
  department: 'Paralysis and Nerve Disease',
  qualifications: [
    'MBBS',
    'MD (Medicine)',
    'DNB (Gastroenterology)',
    'MNAMS',
  ],
  qualificationDisplay: 'MBBS, MD (Medicine), DNB (Gastroenterology), MNAMS',
  registrationNumber: 'DMC-28684',
  experience: '35 Years',
  experienceYears: 35,
  languages: ['English', 'Hindi'],
  languagesDisplay: 'English, Hindi',
  languagesStatsDisplay: 'English & Hindi',
  currentPosition:
    'Founder & Senior Specialist, Public Health Care Center, Dubey Khareya Bazar, Gopalganj, Bihar',
  currentPositionRole: 'Founder & Paralysis and Nerve Disease Specialist',
  currentPositionHospital: 'Public Health Care Center',
  currentPositionStatement:
    'Founder & Senior Specialist at Public Health Care Center, Dubey Khareya Bazar, Gopalganj, Bihar, with over 35 years of medical experience in paralysis and nerve-related diseases.',
  about:
    'Dr. G. P. Sharma, founder of Public Health Care Center, is an experienced healthcare practitioner from Bihar with over 35 years of medical experience. Specializing in paralysis and nerve-related diseases, he is dedicated to providing compassionate care and personalized medical attention. Through his clinic in Dubey Khareya Bazar, Gopalganj, Bihar, he strives to make healthcare accessible to the local community.',
  expertise: [
    { title: 'Paralysis', hindi: 'लकवा' },
    { title: 'Nerve Weakness', hindi: 'नसों की कमजोरी' },
    { title: 'Epilepsy (Seizures)', hindi: 'मिर्गी / दौरा पड़ना' },
    { title: 'High Blood Pressure', hindi: 'हाई बीपी / उच्च रक्तचाप' },
    { title: 'Diabetes', hindi: 'शुगर / मधुमेह' },
    { title: 'Asthma', hindi: 'दमा / सांस की बीमारी' },
    { title: 'Pneumonia', hindi: 'निमोनिया / फेफड़ों में संक्रमण' },
    { title: 'Tuberculosis (TB)', hindi: 'टीबी / तपेदिक' },
  ],
  experienceHistory: [
    {
      institution: 'Yatharth Superspeciality Hospital, Greater Noida',
      role: 'Director & Head of the Department, Gastroenterology',
    },
    {
      institution: 'Fortis Flt. Lt. Rajan Dhall Hospital, Vasant Kunj, New Delhi',
    },
    {
      institution: 'Jaypee Hospital, Noida',
    },
    {
      institution: 'Asian Hospital, Faridabad, Haryana',
    },
    {
      institution: 'Sarvodaya Hospital, Faridabad, Haryana',
    },
    {
      institution:
        'Pushpawati Singhania Research Institute for Gastroenterology and Renal Diseases, New Delhi',
    },
    {
      institution: 'Batra Heart & Medical Research Centre, New Delhi',
    },
  ],
  memberships: [
    'Indian Society of Gastroenterology',
    'American College of Gastroenterology (ACG)',
    'Society of Gastrointestinal Endoscopy of India',
  ],
  clinic: {
    name: 'Public Health Care Center',
    branding: 'Paralysis & Nerve Disease Specialist',
    address: 'Dubey Khareya Bazar, Gopalganj, Bihar 841437',
    mapUrl: 'https://maps.app.goo.gl/FstpP6bUNAGEfsuz5',
    timings: [
      {
        days: 'Monday to Sunday (All Days)',
        time: '6:00 AM to 6:00 PM',
      },
    ],
    phone: '9955663551',
  },
  quickStats: [
    { value: '35 Years', label: 'Experience' },
    { value: 'Paralysis and Nerve Disease', label: 'Specialist' },
    { value: 'English & Hindi', label: 'Languages' },
  ],
  image: '/assets/aistudio/a1d4ffc5-9771-481f-8fbe-114e49ed5caa_08ae4e08.jpg',
  consultationFee: 1000,
};

/**
 * Returns a standard Doctor interface compatible object for Dr. G.P Sharma
 */
export function getFeaturedDoctorEntity() {
  return {
    id: DOCTOR_PROFILE.id,
    name: DOCTOR_PROFILE.name,
    specialization: DOCTOR_PROFILE.specialty,
    qualification: DOCTOR_PROFILE.qualificationDisplay,
    experience_years: DOCTOR_PROFILE.experienceYears,
    bio: DOCTOR_PROFILE.about,
    clinic_address: `${DOCTOR_PROFILE.clinic.name} (${DOCTOR_PROFILE.clinic.branding}), ${DOCTOR_PROFILE.clinic.address}`,
    consultation_fee: DOCTOR_PROFILE.consultationFee,
    avatar_url: DOCTOR_PROFILE.image,
    rating: 5.0,
    review_count: 0,
    is_active: true,
    registration_no: DOCTOR_PROFILE.registrationNumber,
    designation: DOCTOR_PROFILE.designation,
    languages: DOCTOR_PROFILE.languages,
    current_position: DOCTOR_PROFILE.currentPosition,
    created_at: new Date('2024-01-01T00:00:00.000Z').toISOString(),
    updated_at: new Date().toISOString(),
  };
}
