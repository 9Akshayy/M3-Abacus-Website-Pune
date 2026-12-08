import React from 'react';
import { Calendar, ArrowRight, Brain, Users, Zap, CheckCircle, TrendingUp } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function Hero() {
  return (
    <section className="relative pt-24 sm:pt-24 lg:pt-24 pb-8 sm:pb-10 overflow-hidden bg-white">
      
      {/* Bottom-left corner decorative wave curves matching mockup */}
      <div className="absolute bottom-0 left-0 w-44 sm:w-80 h-28 sm:h-48 pointer-events-none z-0 overflow-hidden">
        <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
          <path
            d="M-50 350 C50 220 180 280 260 200 C340 120 280 40 420 -20 L-50 -50 Z"
            fill="url(#orangeGrad)"
            opacity="0.85"
            transform="rotate(-15 150 150)"
          />
          <path
            d="M-40 360 C40 260 140 290 210 230 C280 170 260 80 390 20 L-40 -40 Z"
            fill="url(#blueGrad)"
            opacity="0.95"
            transform="rotate(-10 150 150)"
          />
          <defs>
            <linearGradient id="orangeGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF7A00" />
              <stop offset="100%" stopColor="#FFA64D" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="blueGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Exact Content from Mockup */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            
            {/* Top Subtitle with Orange Dash */}
            <div className="flex items-center gap-2">
              <span className="w-5 sm:w-6 h-[3px] rounded-full bg-[#FF5E00] shrink-0"></span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-[0.12em] sm:tracking-[0.14em]">
                MASTER MATHS MIND ABACUS ACADEMY
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[28px] leading-[1.12] sm:text-5xl lg:text-[52px] font-extrabold font-display text-[#0F172A] sm:leading-[1.08] tracking-tight">
              Build Faster Minds. <br />
              Create Confident Learners. <br />
              <span className="text-[#FF5E00]">Mental Arithmetic.</span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
              Empowering children aged 4 to 14 with whole-brain development, photographic memory, and lightning-fast mental math using the authentic Japanese Soroban method.
            </p>

            {/* 3 Clean Feature Cards (Horizontal Row across mobile & desktop) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1">
              
              {/* Card 1: Whole-Brain */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-white border border-slate-200/90 rounded-2xl p-2 sm:p-2.5 shadow-2xs">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5E00] shrink-0">
                  <Brain className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-800 leading-tight">
                  Whole-Brain<br />Development
                </div>
              </div>

              {/* Card 2: Small Batches */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-white border border-slate-200/90 rounded-2xl p-2 sm:p-2.5 shadow-2xs">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-800 leading-tight">
                  Small 1:5<br />Batches
                </div>
              </div>

              {/* Card 3: Japanese Soroban */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 bg-white border border-slate-200/90 rounded-2xl p-2 sm:p-2.5 shadow-2xs">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <circle cx="7" cy="6" r="1.5" className="fill-current" />
                    <circle cx="12" cy="6" r="1.5" className="fill-current" />
                    <circle cx="17" cy="6" r="1.5" className="fill-current" />
                    <circle cx="7" cy="13" r="1.5" className="fill-current" />
                    <circle cx="12" cy="13" r="1.5" className="fill-current" />
                    <circle cx="17" cy="17" r="1.5" className="fill-current" />
                  </svg>
                </div>
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-800 leading-tight">
                  Japanese<br />Soroban
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#enquiry"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FF5E00] hover:bg-[#E65100] text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-orange-500/20 transition transform active:scale-95"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>BOOK FREE 45-MIN DEMO</span>
                <ArrowRight className="w-4 h-4 ml-0.5 shrink-0" />
              </a>

              <a
                href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-emerald-50/60 border-2 border-[#10B981] text-[#065F46] font-bold text-xs transition shadow-2xs"
              >
                <svg className="w-4 h-4 fill-[#10B981] shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Bottom-left Decorative Handwritten Element & Dot Grid */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 sm:gap-5">
              <div className="hidden sm:grid grid-cols-6 gap-2 text-slate-300">
                {[...Array(24)].map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-300 inline-block"></span>
                ))}
              </div>

              <span className="font-handwriting text-2xl sm:text-3xl font-bold text-[#1E3A8A] -rotate-2 sm:-rotate-3 select-none tracking-wide">
                Better Skills / Brighter Future
              </span>
            </div>

          </div>

          {/* Right Column: Hero Visual Artwork */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[560px]">
              
              {/* Ultra HD Artwork Banner with Crisp Floating Badges */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-slate-200/80 bg-white group">
                <img
                  src="/hero-illustration.jpg"
                  alt="Child practicing Abacus Mental Arithmetic in Ultra HD"
                  className="w-full h-auto object-cover select-none transition-transform duration-500 group-hover:scale-[1.01]"
                />

                {/* Floating Badge 1: Top-Left Live Challenge */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-lg sm:shadow-xl border border-white/80 max-w-[165px] sm:max-w-[210px] animate-fadeIn">
                  <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-amber-600 mb-0.5">
                    <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current text-[#FF5E00] shrink-0" />
                    <span className="truncate">Live Mental Math</span>
                  </div>
                  <div className="text-[11px] sm:text-sm font-black font-display text-slate-900 leading-tight">
                    842 + 569 = <span className="text-[#FF5E00]">1,411</span>
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-bold text-emerald-600 mt-0.5 sm:mt-1 flex items-center gap-1">
                    <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                    <span>Solved in 1.4 sec!</span>
                  </div>
                </div>

                {/* Floating Badge 2: Right-Center 1:5 Batches (Desktop/Tablet overlay) */}
                <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 right-3 sm:right-4 bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 shadow-xl border border-white/80 items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 leading-tight">1:5 Personalized</div>
                    <div className="text-[10px] text-slate-500 font-medium">Live Interactive Batches</div>
                  </div>
                </div>

                {/* Floating Badge 3: Bottom-Left Stronger Focus (Desktop/Tablet overlay) */}
                <div className="hidden sm:block absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white/95 backdrop-blur-md rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-xl border border-white/80">
                  <div className="flex items-center gap-2 mb-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-bold text-slate-900 leading-none">Stronger Focus</div>
                      <div className="text-[9px] text-slate-500 font-medium mt-0.5">Higher Academic Results</div>
                    </div>
                  </div>
                  <div className="w-24 sm:w-28 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-[#FF5E00] to-amber-400 h-full rounded-full w-[88%]"></div>
                  </div>
                </div>

              </div>

              {/* Clean Mobile-Only Highlights Strip below image so photo stays 100% clear */}
              <div className="grid grid-cols-2 gap-2.5 mt-3 sm:hidden">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2.5 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-slate-900 leading-tight">1:5 Batches</div>
                    <div className="text-[9px] text-slate-500 font-medium truncate">Live Personal Attention</div>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-2.5 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="text-[11px] font-bold text-slate-900 leading-none">Stronger Focus</span>
                  </div>
                  <div className="w-full bg-slate-200/70 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-[#FF5E00] to-amber-400 h-full rounded-full w-[88%]"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
