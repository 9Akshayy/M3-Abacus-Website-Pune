import React from 'react';
import { Check, Sparkles, Star, Package, ArrowRight, MessageSquare } from 'lucide-react';
import { COURSES, ACADEMY_INFO } from '../data/academyData';

export default function Courses() {
  return (
    <section id="programs" className="py-10 sm:py-12 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 bg-amber-100/60 px-3 py-1 rounded-full border border-amber-200">
            Ages 4 to 14 Years
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight mt-3 mb-2">
            Structured Learning Programs
          </h2>
          <p className="text-sm text-slate-600">
            Tailored curriculum designed for age-appropriate cognitive development and speed math excellence.
          </p>
        </div>

        {/* 3 Clean Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mb-8 sm:mb-10">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className={`rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-white border transition-all duration-200 flex flex-col justify-between relative shadow-sm hover:shadow-lg ${
                course.popular
                  ? 'border-amber-400 ring-2 ring-amber-400/20 shadow-md'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              {course.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                  Most Popular Choice
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${course.badgeBg}`}>
                    {course.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">1:5 Live Batches</span>
                </div>

                <h3 className="text-xl font-bold font-display text-slate-900 mb-2">
                  {course.title}
                </h3>
                
                <p className="text-xs text-slate-600 leading-relaxed mb-5">
                  {course.desc}
                </p>

                {/* Key Points */}
                <div className="space-y-2 mb-6 border-t border-slate-100 pt-4">
                  {course.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                <a
                  href="#enquiry"
                  className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider text-center transition shadow-xs flex items-center justify-center gap-1.5"
                >
                  <span>Book Demo</span> <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I would like details about ${course.title} program at Master Maths Mind Abacus Academy.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition"
                  title="Enquire on WhatsApp"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Starter Kit Callout */}
        <div className="bg-white rounded-2xl p-5 sm:p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold font-display text-slate-900">
                Official Student Starter Kit Delivered to Your Home
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                Includes authentic Japanese Soroban abacus, full workbook set, flashcards, bag, and practice app access.
              </p>
            </div>
          </div>

          <a
            href="#enquiry"
            className="w-full md:w-auto text-center px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap transition"
          >
            Claim Kit with Demo →
          </a>
        </div>

      </div>
    </section>
  );
}
