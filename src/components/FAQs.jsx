import React, { useState } from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { FAQS, ACADEMY_INFO } from '../data/academyData';

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section id="faqs" className="py-12 sm:py-14 bg-slate-50/80 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-100/60 px-3 py-1 rounded-full border border-amber-200">
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight mt-3 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Quick answers about our batches, age requirements, and starter kits.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3 mb-10">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-150 overflow-hidden bg-white ${
                openIdx === idx ? 'border-amber-300 shadow-sm' : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm font-bold text-slate-900 font-display">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-amber-600 shrink-0 transition-transform duration-200 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIdx === idx && (
                <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick WhatsApp Assistance */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left shadow-xs">
          <div>
            <h4 className="text-xs font-bold text-slate-900">Have a specific question?</h4>
            <p className="text-[11px] text-slate-500">Speak directly to an Admissions Counselor on WhatsApp.</p>
          </div>

          <a
            href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center gap-1.5 shadow-xs whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
