import React, { useState, useEffect } from 'react';
import { MapPin, Globe, Phone, Clock, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function Centers() {
  const [centers, setCenters] = useState([]);

  useEffect(() => {
    fetch('/api/centers')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCenters(data.centers);
        }
      })
      .catch(err => {
        console.error(err);
      });
  }, []);

  return (
    <section id="centers" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 border border-brand-200 text-brand-800 text-xs font-bold uppercase tracking-wider mb-4">
            <Globe className="w-4 h-4 text-brand-600" /> Global Footprint & Campuses
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-slate-900 tracking-tight mb-4">
            Learn Anywhere: Online Live or Physical Centers
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Whether you are located in India, the US, UK, Middle East, or Singapore, your child receives the exact same gold-standard 1:5 personalized instruction.
          </p>
        </div>

        {/* Centers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {centers.map((center, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                idx === 0 
                  ? 'bg-gradient-to-br from-brand-900 via-brand-950 to-slate-900 text-white border-brand-700 shadow-2xl relative overflow-hidden' 
                  : 'bg-white text-slate-900 border-slate-200 shadow-lg hover:shadow-xl'
              }`}
            >
              {idx === 0 && (
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent-amber/10 rounded-full blur-2xl pointer-events-none"></div>
              )}

              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                    idx === 0
                      ? 'bg-accent-amber text-slate-950'
                      : 'bg-brand-50 text-brand-700 border border-brand-200'
                  }`}>
                    {center.mode}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-bold opacity-80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Admissions Open
                  </div>
                </div>

                <h3 className={`text-2xl font-bold font-display mb-1 ${idx === 0 ? 'text-white' : 'text-slate-900'}`}>
                  {center.city}
                </h3>
                <p className={`text-xs font-semibold mb-4 ${idx === 0 ? 'text-accent-amber' : 'text-brand-600'}`}>
                  {center.tagline}
                </p>

                <div className="space-y-3 mb-6 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${idx === 0 ? 'text-brand-300' : 'text-slate-400'}`} />
                    <span className={idx === 0 ? 'text-slate-300' : 'text-slate-600'}>{center.address}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className={`w-4 h-4 shrink-0 mt-0.5 ${idx === 0 ? 'text-brand-300' : 'text-slate-400'}`} />
                    <span className={idx === 0 ? 'text-slate-300' : 'text-slate-600'}>{center.timing}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className={`w-4 h-4 shrink-0 mt-0.5 ${idx === 0 ? 'text-brand-300' : 'text-slate-400'}`} />
                    <span className={idx === 0 ? 'text-slate-300' : 'text-slate-600'}>{center.phone}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={`pt-6 border-t flex flex-wrap items-center justify-between gap-3 ${
                idx === 0 ? 'border-brand-800' : 'border-slate-100'
              }`}>
                <a
                  href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I would like details about ${center.city} classes at M3 Abacus Academy.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                    idx === 0
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp Coordinator</span>
                </a>

                <a
                  href="#enquiry"
                  className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                    idx === 0
                      ? 'bg-accent-amber hover:bg-amber-400 text-slate-950 shadow-md'
                      : 'bg-brand-600 hover:bg-brand-700 text-white shadow-md'
                  }`}
                >
                  Book Demo Here →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Franchise / Partner Callout */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md text-center max-w-3xl mx-auto">
          <h4 className="text-xl font-bold font-display text-slate-900 mb-2">
            Interested in Opening an M3 Abacus Academy Franchise?
          </h4>
          <p className="text-slate-600 text-xs sm:text-sm mb-5">
            Partner with India & Global leader in mental arithmetic. Complete teacher training, internationally certified syllabus, kits, and marketing support provided.
          </p>
          <a
            href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent("Hello! I am interested in exploring an M3 Abacus Academy Franchise opportunity.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400" />
            <span>Apply for Franchise on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
