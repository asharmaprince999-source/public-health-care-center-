import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Clock,
  User,
  Phone,
  FileText,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { dataService } from '../lib/supabase';
import { Doctor, AvailabilitySlot } from '../types';
import { DOCTOR_PROFILE } from '../config/doctorProfile';
import { PageSpinner } from '../components/LoadingSkeleton';
import { buildClinicWhatsAppUrl } from '../components/WhatsAppButton';

// Zod Booking Schema
const bookingSchema = z.object({
  patientName: z.string().min(2, 'Full name must be at least 2 characters'),
  patientPhone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .max(20, 'Phone number too long'),
  reasonForVisit: z.string().max(250, 'Reason cannot exceed 250 characters').optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export const BookingPage: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const [searchParams] = useSearchParams();
  const slotIdParam = searchParams.get('slotId');

  const { showToast } = useToast();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(slotIdParam || '');
  const [selectedDate, setSelectedDate] = useState<string>('');

  const [isLoading, setIsLoading] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // React Hook Form (No login required)
  const {
    register,
    trigger,
    watch,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      patientName: '',
      patientPhone: '',
      reasonForVisit: '',
    },
  });

  // Load Doctor & Available Slots (6:00 AM to 6:00 PM)
  useEffect(() => {
    async function loadData() {
      if (!doctorId) return;
      try {
        setIsLoading(true);
        const doc = await dataService.getDoctorById(doctorId);
        if (!doc) {
          setSubmitError('Specialist could not be found.');
          return;
        }
        setDoctor(doc);

        const availableSlots = await dataService.getAvailableSlots(doctorId);
        setSlots(availableSlots);

        if (slotIdParam) {
          const matchSlot = availableSlots.find((s) => s.id === slotIdParam);
          if (matchSlot) {
            setSelectedSlotId(matchSlot.id);
            setSelectedDate(matchSlot.slot_date);
          } else if (availableSlots.length > 0) {
            setSelectedDate(availableSlots[0].slot_date);
            setSelectedSlotId(availableSlots[0].id);
          }
        } else if (availableSlots.length > 0) {
          setSelectedDate(availableSlots[0].slot_date);
          setSelectedSlotId(availableSlots[0].id);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to load booking schedule';
        setSubmitError(msg);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [doctorId, slotIdParam]);

  // Find currently selected slot object
  const selectedSlot = slots.find((s) => s.id === selectedSlotId);
  const uniqueDates = Array.from(new Set(slots.map((s) => s.slot_date))).sort();
  const dateSlots = slots.filter((s) => s.slot_date === selectedDate);

  const formatTime = (timeStr?: string) => {
    if (!timeStr) return '';
    const parts = timeStr.split(':');
    const h = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
  };

  const patientNameVal = watch('patientName') || '';
  const patientPhoneVal = watch('patientPhone') || '';
  const reasonVal = watch('reasonForVisit') || '';

  const formattedDateText = selectedSlot?.slot_date
    ? new Date(selectedSlot.slot_date + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : selectedDate
    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Earliest Available';

  const formattedTimeText = selectedSlot
    ? `${formatTime(selectedSlot.start_time)} - ${formatTime(selectedSlot.end_time)}`
    : '6:00 AM - 6:00 PM';

  // Build live WhatsApp message
  const waMessage = [
    `Hello ${doctor?.name || DOCTOR_PROFILE.name}, I would like to book an appointment at ${DOCTOR_PROFILE.clinic.name}.`,
    '',
    `Patient Name: ${patientNameVal.trim() || 'Not specified'}`,
    `Phone Number: ${patientPhoneVal.trim() || 'Not specified'}`,
    `Preferred Date: ${formattedDateText}`,
    `Preferred Time: ${formattedTimeText}`,
    reasonVal.trim() ? `Reason / Symptoms: ${reasonVal.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const waBookingUrl = buildClinicWhatsAppUrl(waMessage);

  // Direct WhatsApp booking handler (validates synchronously and opens WhatsApp without locking slot)
  const handleWhatsAppBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nameOk = patientNameVal.trim().length >= 2;
    const phoneOk = patientPhoneVal.trim().length >= 7 && patientPhoneVal.trim().length <= 20;

    if (!nameOk || !phoneOk) {
      e.preventDefault();
      void trigger(['patientName', 'patientPhone', 'reasonForVisit']);
      setSubmitError('Please enter your Full Name and Contact Phone Number before sending on WhatsApp.');
      showToast('error', 'Details Required', 'Please enter your name and phone number first.');
      return;
    }

    setSubmitError(null);
    showToast(
      'success',
      'Opening WhatsApp!',
      'Send your pre-filled appointment message directly to the clinic.'
    );
  };

  if (isLoading) {
    return <PageSpinner text="Preparing your appointment reservation..." />;
  }

  if (!doctor) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <p className="text-slate-600">Doctor not found.</p>
        <Link to="/doctors" className="mt-4 inline-block text-blue-600 text-sm font-semibold">
          Return to Doctors
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header & Back Link */}
      <div className="flex items-center justify-between">
        <Link
          to={`/doctors/${doctor.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Doctor Profile
        </Link>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          Direct Booking • 6:00 AM – 6:00 PM
        </span>
      </div>

      {/* Booking Form Layout */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Step Indicator Bar */}
        <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Book Appointment via WhatsApp
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Select any time between 6:00 AM and 6:00 PM, enter your details, and send your appointment directly on WhatsApp.
          </p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="p-6 sm:p-8 space-y-8">
          {submitError && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Please check your details</p>
                <p className="mt-0.5">{submitError}</p>
              </div>
            </div>
          )}

          {/* 1. Doctor Selected Card */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              1. Selected Specialist
            </h3>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
              <img
                src={doctor.avatar_url || DOCTOR_PROFILE.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-2xl object-cover object-top border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wide">
                  {doctor.specialization}
                </span>
                <h4 className="text-base font-bold text-slate-900 truncate">{doctor.name}</h4>
                {(doctor.designation || doctor.id === DOCTOR_PROFILE.id) && (
                  <p className="text-xs font-semibold text-blue-800 truncate">
                    {doctor.designation || DOCTOR_PROFILE.designation}
                  </p>
                )}
                <p className="text-xs text-slate-500 truncate">{doctor.clinic_address}</p>
              </div>
            </div>
          </div>

          {/* 2. Date & Time Slot Picker (6:00 AM to 6:00 PM) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2. Select Date &amp; Time Slot (6:00 AM – 6:00 PM)
              </h3>
              {selectedSlot && (
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {formatTime(selectedSlot.start_time)} Selected
                </span>
              )}
            </div>

            {/* Date Pills */}
            {uniqueDates.length === 0 ? (
              <p className="text-xs text-slate-500 italic">
                No pre-scheduled online slots shown. You can still send your appointment request directly on WhatsApp below!
              </p>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {uniqueDates.map((dStr) => {
                  const d = new Date(dStr + 'T00:00:00');
                  const isCur = selectedDate === dStr;
                  const firstSlotForDate = slots.find((s) => s.slot_date === dStr);
                  return (
                    <button
                      key={dStr}
                      type="button"
                      onClick={() => {
                        setSelectedDate(dStr);
                        setSelectedSlotId(firstSlotForDate ? firstSlotForDate.id : '');
                      }}
                      className={`px-3.5 py-2.5 rounded-xl border text-left shrink-0 transition-all cursor-pointer ${
                        isCur
                          ? 'bg-blue-600 text-white border-blue-600 shadow-2xs font-semibold'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className={`text-[10px] uppercase block ${isCur ? 'text-blue-100' : 'text-slate-400'}`}>
                        {d.toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                      <span className="text-xs font-bold block">
                        {d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Time Slot Grid */}
            {dateSlots.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {dateSlots.map((slot) => {
                  const isChosen = selectedSlotId === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={`p-3 rounded-xl border text-center text-xs transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                        isChosen
                          ? 'bg-blue-50 border-blue-600 text-blue-700 ring-2 ring-blue-500 font-bold'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700 font-medium'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 mb-0.5 text-slate-400" />
                      <span>{formatTime(slot.start_time)}</span>
                      <span className="text-[10px] text-slate-400">
                        to {formatTime(slot.end_time)}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Patient Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              3. Patient Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    {...register('patientName')}
                    className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all ${
                      errors.patientName ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="Enter patient full name"
                  />
                </div>
                {errors.patientName && (
                  <p className="text-xs text-red-600 mt-1">{errors.patientName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Contact Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    {...register('patientPhone')}
                    className={`w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm bg-slate-50 border rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all ${
                      errors.patientPhone ? 'border-red-300' : 'border-slate-200'
                    }`}
                    placeholder="e.g., 9955663551"
                  />
                </div>
                {errors.patientPhone && (
                  <p className="text-xs text-red-600 mt-1">{errors.patientPhone.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Health Concern / Symptoms <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <textarea
                  {...register('reasonForVisit')}
                  rows={2}
                  className="w-full pl-10 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                  placeholder="E.g., Paralysis consultation, nerve weakness, BP, diabetes, asthma..."
                />
              </div>
              {errors.reasonForVisit && (
                <p className="text-xs text-red-600 mt-1">{errors.reasonForVisit.message}</p>
              )}
            </div>
          </div>

          {/* 4. Booking Summary Box */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Booking Summary
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Doctor</span>
                <span className="font-semibold text-slate-800">{doctor.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Specialization</span>
                <span className="font-semibold text-blue-600">{doctor.specialization}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Appointment Date</span>
                <span className="font-semibold text-slate-800">{formattedDateText}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Appointment Time</span>
                <span className="font-semibold text-slate-800">{formattedTimeText}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Patient Name</span>
                <span className="font-semibold text-slate-800">{patientNameVal || '--'}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Phone</span>
                <span className="font-semibold text-slate-800">{patientPhoneVal || '--'}</span>
              </div>
            </div>
          </div>

          {/* Final Actions: Direct WhatsApp Send + Confirm Slot Reservation */}
          <div className="pt-2 space-y-3">
            {(errors.patientName || errors.patientPhone || submitError) && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  {submitError ||
                    errors.patientName?.message ||
                    errors.patientPhone?.message}
                </span>
              </div>
            )}

            <div>
              <a
                href={waBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppBookingClick}
                className="w-full py-3.5 px-6 bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1da850] text-white font-bold text-sm sm:text-base rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2.5"
              >
                <span>Send Appointment on WhatsApp</span>
              </a>
            </div>
            <p className="text-center text-[11px] text-slate-400">
              No account or login needed. Clinic timing: 6:00 AM to 6:00 PM daily at {DOCTOR_PROFILE.clinic.name}.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
