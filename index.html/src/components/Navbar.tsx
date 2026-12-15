import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Menu, X, Phone } from 'lucide-react';
import { DOCTOR_PROFILE } from '../config/doctorProfile';
import { WhatsAppButton } from './WhatsAppButton';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isHome = location.pathname === '/';

  // Smooth scroll helper for on-page sections when on home, or navigate to home with hash
  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Compact Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-hidden"
            id="navbar-brand-link"
          >
            <div className="flex items-center shrink-0 group-hover:scale-105 transition-transform duration-150">
              <img
                src="/assets/aistudio/image_69c1a815.png"
                alt="Public Health Care Center"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[13px] sm:text-base lg:text-[15px] xl:text-lg font-bold tracking-tight text-slate-900 leading-tight">
                Public Health Care Center
              </span>
              <span className="hidden sm:inline text-xs text-slate-500 font-medium border-l border-slate-200 pl-2 leading-tight">
                Paralysis Specialist
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            <Link
              to="/"
              className={`text-xs font-semibold transition-colors ${
                isActive('/') && !location.hash
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
            </Link>

            <button
              onClick={() => handleNavClick('about')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              About
            </button>

            <button
              onClick={() => handleNavClick('specializations')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Specialties
            </button>

            <button
              onClick={() => handleNavClick('clinic-info')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Timings
            </button>

            <Link
              to="/doctors"
              className={`text-xs font-semibold transition-colors ${
                isActive('/doctors')
                  ? 'text-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Doctors
            </Link>
          </nav>

          {/* Desktop Right Actions: WhatsApp + Book Appointment (No Login Required) */}
          <div className="hidden sm:flex items-center gap-2.5">
            <WhatsAppButton variant="header" customText="WhatsApp" />

            <button
              onClick={() => handleNavClick('appointments')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle & Quick Actions */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              onClick={() => handleNavClick('appointments')}
              className="px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-600 active:bg-blue-700 rounded-lg shadow-2xs min-h-[36px] flex items-center justify-center whitespace-nowrap shrink-0"
            >
              Book Slot
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 active:bg-slate-100 rounded-lg min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 rounded-xl"
            >
              Home
            </Link>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 rounded-xl"
            >
              About Doctor
            </button>
            <button
              onClick={() => handleNavClick('specializations')}
              className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 rounded-xl"
            >
              Clinical Specialties
            </button>
            <button
              onClick={() => handleNavClick('clinic-info')}
              className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 rounded-xl"
            >
              Clinic Timings &amp; Location
            </button>
            <Link
              to="/doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 rounded-xl"
            >
              All Doctors Directory
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={`tel:${DOCTOR_PROFILE.clinic.phone}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 text-center text-xs font-bold text-slate-700 bg-slate-100 active:bg-slate-200 rounded-xl min-h-[44px] flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span>Call Clinic ({DOCTOR_PROFILE.clinic.phone})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
