import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-10 sm:pt-12 pb-28 sm:pb-10 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-slate-800/80">
          
          {/* Brand Info with Official Logo (Spans full width on mobile, 4 columns on desktop) */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white p-1 shrink-0 shadow-sm flex items-center justify-center overflow-hidden border border-slate-200">
                <img
                  src="/logo.jpg"
                  alt="Master Maths Mind Abacus Academy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="text-base sm:text-lg font-black font-display tracking-tight text-white block">
                  MASTER MATHS MIND
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold text-amber-400 tracking-wider uppercase block">
                  ABACUS ACADEMY • RJ GROUP
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal max-w-sm">
              Empowering children aged 4 to 14 with whole-brain development, photographic memory, and speed mental arithmetic through authentic Japanese Soroban abacus training.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>ISO 9001:2015 & RJ Group Certified</span>
            </div>
          </div>

          {/* Quick Links (Spans 1 col on mobile, 2 columns on desktop) */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-xs font-bold font-display text-white uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#benefits" className="hover:text-white transition">Brain Science</a></li>
              <li><a href="#programs" className="hover:text-white transition">Courses & Batches</a></li>
              <li><a href="#champions" className="hover:text-white transition">Our Champions</a></li>
              <li><a href="#portal" className="hover:text-white transition">Student Portal</a></li>
              <li><a href="#reviews" className="hover:text-white transition">Parent Reviews</a></li>
            </ul>
          </div>

          {/* Programs (Spans 1 col on mobile, 3 columns on desktop) */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-xs font-bold font-display text-white uppercase tracking-wider mb-3">
              Programs
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#enquiry" className="hover:text-white transition">Foundation (Ages 4–6)</a></li>
              <li><a href="#enquiry" className="hover:text-white transition">Junior Prodigy (Ages 7–10)</a></li>
              <li><a href="#enquiry" className="hover:text-white transition">Grandmaster (Ages 11–14)</a></li>
              <li><a href="#enquiry" className="hover:text-white transition">1:5 Small Live Batches</a></li>
              <li><a href="#enquiry" className="hover:text-white transition">Olympiad Training</a></li>
            </ul>
          </div>

          {/* Contact Desk & WhatsApp (Full width on mobile, 3 columns on desktop) */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-xs font-bold font-display text-white uppercase tracking-wider mb-3">
              Admissions Desk
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{ACADEMY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{ACADEMY_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Global Online & Academy Centers</span>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp Admissions</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Master Maths Mind Abacus Academy (RJ Group). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms</a>
            <a href="#enquiry" className="text-amber-400 hover:underline">Book Free Demo</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
