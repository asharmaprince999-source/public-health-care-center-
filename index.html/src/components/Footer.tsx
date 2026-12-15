import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex items-center shrink-0 bg-white rounded-xl px-2 py-1 shadow-xs">
                <img
                  src="/assets/aistudio/image_69c1a815.png"
                  alt="Public Health Care Center"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                Public Health Care Center
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              {APP_CONFIG.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Doctors &amp; Protected Booking</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Browse Doctors
                </Link>
              </li>
              <li>
                <Link to="/book/doc-dr-gp-sharma" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/91${APP_CONFIG.emergencyPhone}?text=${encodeURIComponent('Hello Dr. G. P. Sharma, I would like to book an appointment at Public Health Care Center.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Book via WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${APP_CONFIG.emergencyPhone}`} className="hover:text-white transition-colors">
                  Call Clinic Helpline
                </a>
              </li>
            </ul>
          </div>

          {/* Medical Specialties */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Specialties
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/doctors?specialization=Paralysis+and+Nerve+Disease+Specialist" className="hover:text-white transition-colors">
                  Paralysis &amp; Nerve Weakness
                </Link>
              </li>
              <li>
                <Link to="/doctors/doc-dr-gp-sharma" className="hover:text-white transition-colors">
                  Epilepsy (Seizures) Care
                </Link>
              </li>
              <li>
                <Link to="/doctors/doc-dr-gp-sharma" className="hover:text-white transition-colors">
                  High BP &amp; Diabetes Care
                </Link>
              </li>
              <li>
                <Link to="/doctors/doc-dr-gp-sharma" className="hover:text-white transition-colors">
                  Asthma, Pneumonia &amp; TB
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Helpline */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Contact &amp; Support
            </h4>
            <div className="flex items-start gap-2.5 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <a
                href={APP_CONFIG.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline decoration-slate-700 underline-offset-4 transition-colors"
              >
                {APP_CONFIG.address}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <a href={`tel:${APP_CONFIG.emergencyPhone}`} className="hover:text-white">
                {APP_CONFIG.emergencyPhone} (Clinic Helpline)
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{APP_CONFIG.supportEmail}</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 leading-relaxed">
          <p>
            <strong>Medical Disclaimer:</strong> Public Health Care Center provides clinic consultation scheduling with Dr. G. P. Sharma in Dubey Khareya Bazar, Gopalganj, Bihar. In the event of a medical emergency or life-threatening situation, please contact emergency services (112 / 108) or visit the nearest emergency medical facility immediately.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-4 mt-4 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Public Health Care Center. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for healthcare accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
