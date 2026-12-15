import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Building2,
  Activity,
  ExternalLink,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { DOCTOR_PROFILE } from '../config/doctorProfile';
import { dataService } from '../lib/supabase';
import { AvailabilitySlot } from '../types';
import { WhatsAppButton, buildClinicWhatsAppUrl } from '../components/WhatsAppButton';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [isLoadingSlots, setIsLoadingSlots] = useState(true);

  useEffect(() => {
    async function fetchSlots() {
      try {
        setIsLoadingSlots(true);
        const available = await dataService.getAvailableSlots(DOCTOR_PROFILE.id);
        setSlots(available);
        if (available.length > 0) {
          // Pre-select first date that has available slots
          const firstDate = available[0].slot_date;
          setSelectedDate(firstDate);
        }
      } catch (err) {
        console.error('Failed to load slots for featured doctor:', err);
      } finally {
        setIsLoadingSlots(false);
      }
    }
    fetchSlots();
  }, []);

  // Format time HH:MM:SS to 12-hour format
  const formatTime = (timeStr: string) => {
    const parts = timeStr.split(':');
    const h = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
  };

  // Format date string YYYY-MM-DD to friendly display
  const formatDateLabel = (dateStr: string) => {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = dateObj.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = dateObj.getDate();
    return { dayName, monthName, dayNum };
  };

  // Group unique dates with available slots
  const uniqueDates = Array.from(new Set(slots.map((s) => s.slot_date))).sort();
  const activeDateSlots = slots.filter((s) => s.slot_date === selectedDate);

  const handleBookSelected = (slot?: AvailabilitySlot) => {
    const targetSlot = slot || selectedSlot;
    if (targetSlot) {
      navigate(`/book/${DOCTOR_PROFILE.id}?slotId=${targetSlot.id}`);
    } else {
      navigate(`/book/${DOCTOR_PROFILE.id}`);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-white pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* LEFT SIDE: Doctor Intro & CTAs */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
              {/* Pill Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-blue-100/80 text-blue-900 text-[11px] sm:text-xs font-bold shadow-2xs">
                <span>{DOCTOR_PROFILE.specialty}</span>
              </div>

              {/* Doctor Name - Sized for Mobile Balance */}
              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {DOCTOR_PROFILE.name}
              </h1>

              {/* Specialty & Experience - Standard Clean Hierarchy */}
              <div className="space-y-2">
                <p className="text-sm xs:text-base sm:text-lg font-bold text-blue-700 tracking-wide uppercase">
                  {DOCTOR_PROFILE.specialty}
                </p>

                <div className="pt-0.5 flex items-center justify-center lg:justify-start gap-1.5 text-xs sm:text-sm font-semibold text-teal-700">
                  <Activity className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{DOCTOR_PROFILE.experience} of Clinical Experience</span>
                </div>
              </div>

              {/* Short Supporting Text */}
              <p className="text-slate-600 text-xs sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Over 35 years of dedicated clinical care for paralysis, nerve weakness, epilepsy, respiratory illnesses, and chronic medical conditions in Gopalganj, Bihar.
              </p>

              {/* Current Role Notice */}
              <div className="p-3 sm:p-3.5 bg-white/95 rounded-xl border border-slate-200/90 shadow-2xs text-xs text-slate-700 max-w-xl mx-auto lg:mx-0 flex items-start gap-2.5 text-left">
                <Building2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong className="text-slate-900 font-bold">Current Position: </strong>
                  {DOCTOR_PROFILE.currentPositionStatement}
                </p>
              </div>

              {/* Action Buttons - Settled & Fluid on Desktop and Mobile */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full max-w-md sm:max-w-none mx-auto lg:mx-0">
                <WhatsAppButton
                  variant="hero"
                  customText="Book on WhatsApp"
                  className="w-full sm:w-auto min-h-[46px]"
                />

                <a
                  href="#appointments"
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Choose Time Slot</span>
                </a>

                <a
                  href={`tel:${DOCTOR_PROFILE.clinic.phone}`}
                  className="w-full sm:w-auto px-5 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 active:bg-slate-100 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>Call {DOCTOR_PROFILE.clinic.phone}</span>
                </a>

                <Link
                  to={`/doctors/${DOCTOR_PROFILE.id}`}
                  className="w-full sm:w-auto px-5 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 active:bg-slate-100 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-1.5 min-h-[46px]"
                >
                  <span>View Profile</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE: Prominent Portrait Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                {/* Subtle professional medical background treatment */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-teal-500/10 to-blue-400/5 rounded-3xl transform rotate-1 scale-102 -z-10" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-100/50 rounded-full blur-2xl -z-10" />
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-teal-100/50 rounded-full blur-2xl -z-10" />

                <div className="bg-white rounded-3xl p-3 border border-slate-200/90 shadow-xl overflow-hidden">
                  <img
                    src="/assets/aistudio/image_8f5320f9.png"
                    alt="Public Health Care Center - Medical Care"
                    className="w-full h-auto max-h-[460px] object-cover rounded-2xl border border-slate-100"
                    loading="eager"
                  />
                  <div className="pt-3 pb-1 px-2 flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold text-slate-800 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                      Consultations Active
                    </span>
                    <span className="text-slate-500 font-medium">
                      {DOCTOR_PROFILE.specialty}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. QUICK PROFILE STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-2 sm:gap-6 bg-white rounded-2xl border border-slate-200/90 shadow-md p-3.5 sm:p-6 overflow-hidden">
          {DOCTOR_PROFILE.quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="text-center py-2 px-1.5 sm:px-3 flex flex-col justify-center border-b last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 border-slate-100"
            >
              <div
                className={`font-extrabold text-blue-900 tracking-tight leading-tight flex items-center justify-center min-h-[32px] sm:min-h-[40px] ${
                  stat.value.length > 12
                    ? 'text-base sm:text-lg md:text-xl lg:text-2xl'
                    : stat.value.length > 8
                    ? 'text-base sm:text-lg md:text-xl lg:text-2xl'
                    : 'text-xl sm:text-2xl lg:text-3xl'
                }`}
                title={stat.value}
              >
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-sm font-medium text-slate-600 mt-1 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT THE DOCTOR */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 lg:p-10 shadow-xs space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-600">
                Meet Your Specialist
              </span>
              <h2 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-0.5">
                About the Founder – Dr. G. P. Sharma
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-lg text-[11px] sm:text-xs font-semibold">
                Languages: {DOCTOR_PROFILE.languagesDisplay}
              </span>
            </div>
          </div>

          <div className="text-slate-700 text-xs sm:text-base leading-relaxed space-y-3 sm:space-y-4">
            <p>
              Dr. G. P. Sharma, founder of Public Health Care Center, is an experienced healthcare practitioner from Bihar with over{' '}
              <strong className="font-semibold text-slate-900">35 years of medical experience</strong>. Specializing in paralysis and nerve-related diseases, he is dedicated to providing compassionate care and personalized medical attention. Through his clinic in Dubey Khareya Bazar, Gopalganj, Bihar, he strives to make healthcare accessible to the local community.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SPECIALIZATION & EXPERTISE */}
      <section id="specializations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
            Clinical Focus
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Specialization &amp; Expertise
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Specialized diagnosis and compassionate care for paralysis, nerve disorders, respiratory, and chronic medical conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DOCTOR_PROFILE.expertise.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-xs hover:border-blue-200 transition-all flex items-start gap-3.5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-50 group-hover:bg-blue-600 text-blue-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-1 leading-snug">
                  {item.hindi}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. AVAILABLE APPOINTMENTS */}
      <section id="appointments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Direct Scheduling
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              Available Appointments
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select an upcoming date and time slot to book your clinic consultation with {DOCTOR_PROFILE.name}.
            </p>
          </div>

          <Link
            to={`/book/${DOCTOR_PROFILE.id}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Complete Booking Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
          {isLoadingSlots ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              Loading live appointment slots...
            </div>
          ) : uniqueDates.length === 0 ? (
            <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 space-y-3">
              <Clock className="w-8 h-8 text-slate-400 mx-auto" />
              <h4 className="text-sm font-bold text-slate-800">Book Directly on WhatsApp</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Message {DOCTOR_PROFILE.name} directly on WhatsApp or call {DOCTOR_PROFILE.clinic.phone} to confirm your appointment time.
              </p>
              <div className="pt-1 flex justify-center">
                <WhatsAppButton variant="inline" customText="Send Appointment on WhatsApp" />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Date Selector Pills */}
              <div>
                <span className="text-xs font-semibold text-slate-500 block mb-2">
                  Select Consultation Date
                </span>
                <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
                  {uniqueDates.map((dateStr) => {
                    const { dayName, monthName, dayNum } = formatDateLabel(dateStr);
                    const isSelected = dateStr === selectedDate;
                    return (
                      <button
                        key={dateStr}
                        onClick={() => {
                          setSelectedDate(dateStr);
                          setSelectedSlot(null);
                        }}
                        className={`shrink-0 px-4 py-3 rounded-2xl text-center border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80'
                        }`}
                      >
                        <span className="block text-[11px] font-medium opacity-80 uppercase">
                          {dayName}
                        </span>
                        <span className="block text-base font-bold leading-tight">
                          {dayNum} {monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slots Grid */}
              <div>
                <span className="text-xs font-semibold text-slate-500 block mb-2">
                  Available Consultation Timings for {selectedDate}
                </span>

                {activeDateSlots.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">No slots available for this date.</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    {activeDateSlots.map((slot) => {
                      const isChosen = selectedSlot?.id === slot.id;
                      return (
                        <button
                          key={slot.id}
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            isChosen
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                              : 'bg-white hover:bg-blue-50 text-slate-800 border-slate-200'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{formatTime(slot.start_time)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Slot Confirmation Action */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 text-center sm:text-left">
                  {selectedSlot ? (
                    <span className="text-slate-900 font-semibold">
                      Selected: {selectedDate} at {formatTime(selectedSlot.start_time)}
                    </span>
                  ) : (
                    <span>Select a time slot or send your request directly via WhatsApp.</span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={buildClinicWhatsAppUrl(
                      selectedSlot
                        ? `Hello ${DOCTOR_PROFILE.name}, I would like to book an appointment at ${DOCTOR_PROFILE.clinic.name}.\nPreferred Date: ${selectedDate}\nPreferred Time: ${formatTime(selectedSlot.start_time)}`
                        : `Hello ${DOCTOR_PROFILE.name}, I would like to book an appointment at ${DOCTOR_PROFILE.clinic.name}.\nPreferred Date: ${selectedDate || 'Earliest Available'}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Book on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => handleBookSelected()}
                    className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    {selectedSlot ? 'Proceed with Selected Slot' : 'Enter Details & Book'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. CLINIC INFORMATION */}
      <section id="clinic-info" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden relative">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-0" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Clinic Details */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
                <span>{DOCTOR_PROFILE.clinic.branding}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {DOCTOR_PROFILE.clinic.name}
              </h3>

              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <a
                    href={DOCTOR_PROFILE.clinic.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-relaxed text-slate-200 hover:text-teal-300 underline decoration-slate-600 underline-offset-4 transition-colors"
                  >
                    {DOCTOR_PROFILE.clinic.address}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                  <p className="text-slate-200">
                    Appointment Helpline: <a href={`tel:${DOCTOR_PROFILE.clinic.phone}`} className="font-bold text-white hover:underline">{DOCTOR_PROFILE.clinic.phone}</a>
                  </p>
                </div>
              </div>

              {/* Direct Helpline & Google Maps Actions in Clinic Section */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={`tel:${DOCTOR_PROFILE.clinic.phone}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-900 text-xs sm:text-sm font-bold shadow-md transition-colors min-h-[46px]"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Clinic Helpline ({DOCTOR_PROFILE.clinic.phone})</span>
                </a>
                <a
                  href={DOCTOR_PROFILE.clinic.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/25 text-white border border-white/20 text-xs sm:text-sm font-semibold shadow-sm transition-colors min-h-[46px]"
                >
                  <MapPin className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                </a>
              </div>
            </div>

            {/* Consultation Timings Box */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/15 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300">
                <Clock className="w-4 h-4" />
                <span>Consultation Timings</span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm">
                {DOCTOR_PROFILE.clinic.timings.map((timing, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col xs:flex-row xs:items-center justify-between py-2 border-b border-white/10 last:border-b-0 gap-1.5 xs:gap-2"
                  >
                    <span className="font-medium text-slate-200">{timing.days}</span>
                    <span className="font-bold text-white bg-white/15 px-2.5 py-1 rounded-lg self-start xs:self-auto text-xs sm:text-sm">
                      {timing.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="#appointments"
                  className="w-full py-3 px-4 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-colors block text-center min-h-[44px] flex items-center justify-center"
                >
                  Check Today's Open Slots
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL BOOKING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-teal-700 rounded-3xl p-5 sm:p-8 lg:p-12 text-white text-center space-y-5 sm:space-y-6 shadow-xl overflow-hidden">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/20 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            Powered by {APP_CONFIG.name}
          </span>
          <h2 className="text-xl xs:text-2xl sm:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
            Schedule Your Consultation with {DOCTOR_PROFILE.name}
          </h2>
          <p className="text-xs sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed">
            Reserve your consultation slot in seconds. Instant confirmation with reference code and direct clinic coordination.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
            <WhatsAppButton
              variant="hero"
              customText="Book on WhatsApp"
              className="w-full sm:w-auto min-h-[46px]"
            />
            <Link
              to={`/book/${DOCTOR_PROFILE.id}`}
              className="w-full sm:w-auto px-6 py-3.5 bg-white text-blue-700 hover:bg-blue-50 active:bg-blue-100 text-xs sm:text-sm font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 min-h-[46px]"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book an Appointment Now</span>
            </Link>
            <a
              href={`tel:${DOCTOR_PROFILE.clinic.phone}`}
              className="w-full sm:w-auto px-5 py-3.5 bg-blue-800/60 hover:bg-blue-800 active:bg-blue-900 text-white text-xs sm:text-sm font-semibold rounded-xl border border-white/20 transition-colors flex items-center justify-center gap-2 min-h-[46px]"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call {DOCTOR_PROFILE.clinic.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
