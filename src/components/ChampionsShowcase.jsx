import React, { useState } from 'react';
import { Trophy, Award, Sparkles, CheckCircle2, ArrowRight, Star, Users } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function ChampionsShowcase() {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);

  const groupImages = [
    {
      src: "/champions-group.jpg",
      title: "Master Maths Mind State Champions Batch",
      subtitle: "Over 25+ student trophy winners with Senior Master Trainer"
    },
    {
      src: "/champions-group-2.jpg",
      title: "National Mental Math Olympiad Achievers",
      subtitle: "Recognized for speed calculation and flash anzan excellence"
    }
  ];

  return (
    <section id="champions" className="py-10 sm:py-12 bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold mb-3 shadow-2xs">
            <Trophy className="w-4 h-4 text-[#FF5E00]" />
            <span>Real Students • Real Trophies • Proven Results</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight mb-2">
            Meet Our Proud Champions & Achievers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Witness the joy of real achievement! Our students consistently sweep state and national abacus competitions with lightning mental speed and unbreakable confidence.
          </p>
        </div>

        {/* Bento Grid Showcase */}
        {/* Bento Grid Showcase - Perfectly Symmetrical 50/50 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          
          {/* Main Large Trophy Group Photo Card (Left / 50%) */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-md flex flex-col justify-between h-full group">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-slate-100 shadow-inner flex-1 mb-3.5 sm:mb-4">
              <img
                src={groupImages[activeGroupIndex].src}
                alt={groupImages[activeGroupIndex].title}
                className="w-full h-full object-cover object-center transition-all duration-300 group-hover:scale-[1.02]"
              />

              {/* Overlays on Image */}
              <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 bg-slate-950/85 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1.5 border border-white/20 shadow-sm max-w-[calc(100%-1.25rem)]">
                <Trophy className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">Annual Abacus Championship Winners</span>
              </div>

              {/* Photo Switcher Buttons */}
              <div className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 flex items-center gap-1 sm:gap-1.5 bg-slate-950/80 backdrop-blur-md p-1 rounded-xl border border-white/20 text-xs text-white shadow-sm">
                <button
                  onClick={() => setActiveGroupIndex(0)}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg text-[10px] font-bold transition ${
                    activeGroupIndex === 0
                      ? 'bg-[#FF5E00] text-white shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Batch 1
                </button>
                <button
                  onClick={() => setActiveGroupIndex(1)}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg text-[10px] font-bold transition ${
                    activeGroupIndex === 1
                      ? 'bg-[#FF5E00] text-white shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Batch 2
                </button>
              </div>
            </div>

            {/* Bottom Caption & Stats */}
            <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 text-xs">
              <div>
                <h4 className="font-bold text-slate-900 text-sm">
                  {groupImages[activeGroupIndex].title}
                </h4>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  {groupImages[activeGroupIndex].subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 px-3 sm:px-3.5 py-1.5 rounded-xl font-bold text-xs shrink-0">
                <Award className="w-4 h-4 text-[#FF5E00]" />
                <span>25+ Gold Trophies Won</span>
              </div>
            </div>
          </div>

          {/* Right Column: Prodigy Spotlight & Academy Seal (Right / 50%) */}
          <div className="flex flex-col gap-5 sm:gap-6 justify-between h-full">
            
            {/* Card 1: Real Student Prodigy with Soroban Abacus */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-md flex flex-col sm:flex-row items-center text-center sm:text-left gap-3.5 sm:gap-5 flex-1">
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border-2 border-amber-400/90 shadow-sm">
                <img
                  src="/student-girl-abacus.jpg"
                  alt="Student practicing Japanese Soroban Abacus"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-500 text-slate-950 font-black text-[8px] uppercase px-1.5 py-0.5 rounded-full border border-white">
                  Prodigy
                </span>
              </div>

              <div className="space-y-1.5 flex-1">
                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#FF5E00] bg-orange-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Hands-On Mastery
                </div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  Real Japanese Soroban Technique
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Trained with authentic physical beads, transitioning into pure mental calculation (Anzan).
                </p>
                <div className="pt-0.5 flex items-center justify-center sm:justify-start gap-1 text-[11px] text-emerald-700 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>5x Faster than Calculator</span>
                </div>
              </div>
            </div>

            {/* Card 2: Official Academy Seal & Championship Track Record */}
            <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-800 shadow-md flex flex-col justify-between flex-1">
              <div className="flex items-center gap-3.5 mb-2">
                <img
                  src="/logo-red.jpg"
                  alt="Master Maths Mind Red Seal"
                  className="w-12 h-12 rounded-xl object-contain border border-amber-400/40 p-0.5 bg-black/40 shrink-0 shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold font-display text-white">
                    Master Maths Mind RJ Group
                  </h4>
                  <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">
                    Championship Proven Coaching
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800 text-center my-1.5">
                <div className="p-1">
                  <div className="text-lg font-black font-display text-amber-400">850+</div>
                  <div className="text-[10px] text-slate-400">Medals Won</div>
                </div>
                <div className="p-1 border-x border-slate-800">
                  <div className="text-lg font-black font-display text-emerald-400">100%</div>
                  <div className="text-[10px] text-slate-400">Pass Rate</div>
                </div>
                <div className="p-1">
                  <div className="text-lg font-black font-display text-blue-400">1:5</div>
                  <div className="text-[10px] text-slate-400">Batch Ratio</div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 text-center sm:text-left">
                <span className="text-[11px] text-slate-400">Admissions open for next tournament batch!</span>
                <a
                  href="#enquiry"
                  className="px-4 py-2.5 sm:py-2 rounded-xl bg-[#FF5E00] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition whitespace-nowrap flex items-center justify-center gap-1 shadow-xs"
                >
                  <span>Enroll Child</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
