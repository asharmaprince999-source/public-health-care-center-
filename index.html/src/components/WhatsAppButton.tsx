import React, { useState } from 'react';
import { X, Send, Calendar, User, Phone, MessageSquare } from 'lucide-react';
import { DOCTOR_PROFILE } from '../config/doctorProfile';

/**
 * Authentic Official WhatsApp Brand Logo Component
 * High-definition vector SVG matching WhatsApp's official design system
 */
export const WhatsAppOfficialIcon: React.FC<{
  size?: number;
  className?: string;
  showCircle?: boolean;
}> = ({ size = 24, className = '', showCircle = false }) => {
  if (showCircle) {
    return (
      <svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="24" fill="#25D366" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 8.5C15.44 8.5 8.5 15.44 8.5 24c0 2.97.83 5.86 2.41 8.35L9.36 39.5l7.35-1.51A15.4 15.4 0 0024 39.5c8.56 0 15.5-6.94 15.5-15.5S32.56 8.5 24 8.5zm-2.02 24.31a12.7 12.7 0 01-5.55-1.29l-.4-.23-4.11 1.08 1.1-4.01-.26-.41a12.75 12.75 0 01-1.63-6.19c0-7.07 5.76-12.83 12.87-12.83 7.07 0 12.83 5.76 12.83 12.83 0 7.07-5.76 12.83-12.85 12.83zm7.04-9.6c-.39-.19-2.28-1.12-2.63-1.25-.35-.13-.61-.19-.87.19-.26.39-.99 1.25-1.22 1.51-.23.26-.45.29-.84.1-.39-.19-1.63-.6-3.1-1.91-1.15-1.02-1.92-2.29-2.15-2.67-.23-.39-.02-.59.17-.79.17-.17.39-.45.58-.67.19-.23.26-.39.39-.64.13-.26.06-.48-.03-.67-.1-.19-.87-2.09-1.19-2.86-.31-.75-.63-.65-.87-.66l-.74-.01c-.26 0-.67.1-.99.45-.35.39-1.35 1.32-1.35 3.21 0 1.9 1.38 3.73 1.57 3.99.19.26 2.72 4.15 6.58 5.82 2.81 1.22 3.39.97 4 .92 1.25-.12 2.28-1.03 2.6-1.77.32-.74.32-1.38.23-1.51-.1-.13-.35-.23-.74-.42z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.56.723 4.954 1.977 7.008L2.667 29.333l6.533-1.712A13.256 13.256 0 0016 29.333c7.364 0 13.333-5.969 13.333-13.333S23.364 2.667 16 2.667zm-1.84 21.034a10.87 10.87 0 01-4.757-1.106l-.341-.202-3.52 0.923.94-3.432-.222-.353A10.92 10.92 0 014.867 16c0-6.064 4.936-11 11-11 6.065 0 11 4.936 11 11 0 6.065-4.935 11-11.027 11zm6.037-8.243c-.33-.166-1.954-.964-2.257-1.074-.303-.11-.522-.165-.742.165-.22.33-.853 1.074-1.045 1.294-.193.22-.385.248-.716.083-.33-.165-1.393-.514-2.654-1.638-.982-.876-1.646-1.958-1.839-2.288-.193-.33-.02-.509.145-.673.149-.148.33-.385.496-.577.165-.193.22-.33.33-.55.11-.22.055-.413-.027-.578-.083-.165-.743-1.79-.1019-2.45-.268-.644-.541-.557-.743-.567l-.633-.011c-.22 0-.578.083-.88.413-.303.33-1.156 1.129-1.156 2.752 0 1.624 1.183 3.193 1.349 3.414.165.22 2.327 3.553 5.637 4.983 2.41 1.042 2.9 1.135 3.424 1.085 1.072-.1 1.954-.88 2.229-1.514.275-.633.275-1.184.193-1.294-.083-.11-.303-.193-.633-.358z"
      />
    </svg>
  );
};

export function formatWhatsAppDigits(phone: string): string {
  let digits = phone.replace(/[^0-9]/g, '');
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.length === 10 ? `91${digits}` : digits;
}

export function buildWhatsAppUrlForNumber(phone: string, message: string): string {
  const waNumber = formatWhatsAppDigits(phone);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function buildClinicWhatsAppUrl(message?: string): string {
  const text =
    message ||
    `Hello ${DOCTOR_PROFILE.name}, I would like to book an appointment at ${DOCTOR_PROFILE.clinic.name}.`;
  return buildWhatsAppUrlForNumber(DOCTOR_PROFILE.clinic.phone, text);
}

interface WhatsAppButtonProps {
  variant?: 'floating' | 'header' | 'inline' | 'hero';
  className?: string;
  customText?: string;
  message?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  variant = 'floating',
  className = '',
  customText,
  message,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [concern, setConcern] = useState('Paralysis / Nerve Disease');

  const waUrl = buildClinicWhatsAppUrl(message);

  // 1. Hero or Inline variant
  if (variant === 'hero' || variant === 'inline') {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-xs transition-all active:scale-95 ${className}`}
        title={`Book with ${DOCTOR_PROFILE.name} on WhatsApp`}
        aria-label={customText || 'Book on WhatsApp'}
      >
        <span>{customText || 'WhatsApp Us'}</span>
      </a>
    );
  }

  // 2. Header variant
  if (variant === 'header') {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold shadow-2xs transition-colors ${className}`}
        title={`Book via WhatsApp (${DOCTOR_PROFILE.clinic.phone})`}
      >
        <span>{customText || 'WhatsApp'}</span>
      </a>
    );
  }

  // 3. Floating WhatsApp Appointment Assistant
  const assistantMessageLines = [
    `Hello ${DOCTOR_PROFILE.name}, I would like to book an appointment at ${DOCTOR_PROFILE.clinic.name}.`,
    patientName.trim() ? `Patient Name: ${patientName.trim()}` : null,
    patientPhone.trim() ? `Phone: ${patientPhone.trim()}` : null,
    preferredDate.trim() ? `Preferred Date: ${preferredDate.trim()}` : null,
    concern.trim() ? `Health Concern: ${concern.trim()}` : null,
  ].filter(Boolean);

  const assistantWaUrl = buildClinicWhatsAppUrl(assistantMessageLines.join('\n'));

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          className="w-[calc(100vw-2rem)] sm:w-88 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
          role="dialog"
          aria-label="WhatsApp Appointment Assistant"
        >
          {/* Assistant Header */}
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <WhatsAppOfficialIcon size={28} showCircle />
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight truncate">
                  WhatsApp Appointment
                </p>
                <p className="text-[11px] text-emerald-100 truncate">
                  {DOCTOR_PROFILE.clinic.name} • Direct Clinic Chat
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close WhatsApp assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Assistant Body */}
          <div className="p-4 space-y-3 bg-slate-50/70">
            <p className="text-xs text-slate-600 leading-relaxed">
              Send your details directly to <strong>{DOCTOR_PROFILE.name}</strong> on WhatsApp — no login needed.
            </p>

            <div className="space-y-2.5">
              <div className="relative">
                <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Patient Name"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#25D366]"
                />
              </div>

              <div className="relative">
                <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#25D366]"
                />
              </div>

              <div className="relative">
                <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#25D366]"
                />
              </div>

              <div className="relative">
                <MessageSquare className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <select
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#25D366]"
                >
                  <option value="Paralysis (लकवा)">Paralysis (लकवा)</option>
                  <option value="Nerve Weakness (नसों की कमजोरी)">Nerve Weakness (नसों की कमजोरी)</option>
                  <option value="Epilepsy / Seizures (मिर्गी / दौरा)">Epilepsy / Seizures (मिर्गी / दौरा)</option>
                  <option value="High Blood Pressure (हाई बीपी)">High Blood Pressure (हाई बीपी)</option>
                  <option value="Diabetes (शुगर / मधुमेह)">Diabetes (शुगर / मधुमेह)</option>
                  <option value="Asthma (दमा / सांस की बीमारी)">Asthma (दमा / सांस की बीमारी)</option>
                  <option value="Pneumonia (निमोनिया)">Pneumonia (निमोनिया)</option>
                  <option value="Tuberculosis / TB (टीबी / तपेदिक)">Tuberculosis / TB (टीबी / तपेदिक)</option>
                  <option value="General Consultation">General Consultation</option>
                </select>
              </div>
            </div>

            <a
              href={assistantWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1da850] text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Appointment on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        id="floating-whatsapp-btn"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] active:bg-[#1da850] text-white shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-hidden ring-2 ring-white/50 cursor-pointer"
        title={`WhatsApp Appointment Assistant (${DOCTOR_PROFILE.clinic.phone})`}
        aria-label="Open WhatsApp Appointment Assistant"
      >
        <span className="flex items-center gap-1.5 text-white font-bold text-sm tracking-tight select-none">
          <span>WhatsApp</span>
          <span className="text-white/80 font-normal">•</span>
          <span className="text-white/95 font-medium">Book Now</span>
        </span>
      </button>
    </div>
  );
};
