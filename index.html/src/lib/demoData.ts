import { Doctor, AvailabilitySlot, Appointment, Profile } from '../types';
import { getFeaturedDoctorEntity } from '../config/doctorProfile';

export const INITIAL_DEMO_DOCTORS: Doctor[] = [
  getFeaturedDoctorEntity(),
];

// Helper to generate dynamic future dates YYYY-MM-DD in local time
export function getFutureDateString(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateInitialDemoSlots(doctors: Doctor[]): AvailabilitySlot[] {
  // Clinic hours: 6:00 AM to 6:00 PM (hourly slots)
  const clinicDayTimes = [
    { start: '06:00', end: '07:00' },
    { start: '07:00', end: '08:00' },
    { start: '08:00', end: '09:00' },
    { start: '09:00', end: '10:00' },
    { start: '10:00', end: '11:00' },
    { start: '11:00', end: '12:00' },
    { start: '12:00', end: '13:00' },
    { start: '13:00', end: '14:00' },
    { start: '14:00', end: '15:00' },
    { start: '15:00', end: '16:00' },
    { start: '16:00', end: '17:00' },
    { start: '17:00', end: '18:00' },
  ];

  const slots: AvailabilitySlot[] = [];
  doctors.forEach((doc) => {
    for (let day = 0; day <= 9; day++) {
      const dateStr = getFutureDateString(day);

      clinicDayTimes.forEach((t, index) => {
        slots.push({
          id: `slot-${doc.id.substring(0, 8)}-d${day}-t${index}`,
          doctor_id: doc.id,
          slot_date: dateStr,
          start_time: `${t.start}:00`,
          end_time: `${t.end}:00`,
          is_available: true,
          created_at: new Date().toISOString(),
        });
      });
    }
  });

  return slots;
}

export const DEMO_PATIENT_PROFILE: Profile = {
  id: 'patient-demo-user-001',
  full_name: 'Alex Johnson',
  phone: '+1 (555) 234-5678',
  role: 'patient',
  created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  updated_at: new Date().toISOString(),
};

export const DEMO_ADMIN_PROFILE: Profile = {
  id: 'admin-demo-user-001',
  full_name: 'Dr. Katherine Bell (Clinic Admin)',
  phone: '+1 (555) 987-6543',
  role: 'admin',
  created_at: new Date(Date.now() - 86400000 * 30).toISOString(),
  updated_at: new Date().toISOString(),
};

export function generateInitialDemoAppointments(
  _doctors: Doctor[],
  _slots: AvailabilitySlot[]
): Appointment[] {
  return [];
}
