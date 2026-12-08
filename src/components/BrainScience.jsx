import React from 'react';
import { Brain, Zap, Target, Smile } from 'lucide-react';
import { BENEFITS } from '../data/academyData';

export default function BrainScience() {
  const iconMap = {
    Brain: <Brain className="w-5 h-5 text-blue-600" />,
    Zap: <Zap className="w-5 h-5 text-[#FF5E00]" />,
    Target: <Target className="w-5 h-5 text-emerald-600" />,
    Smile: <Smile className="w-5 h-5 text-indigo-600" />,
  };

  return (
    <section id="benefits" className="py-10 sm:py-12 bg-slate-50/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF5E00] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Neuroscience-Backed Learning
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-slate-900 tracking-tight mt-2.5 mb-2">
            Why Soroban Mental Math Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Children aged 4 to 14 experience their peak neuroplastic window. Tactile and visual bead methodology synchronizes both brain hemispheres.
          </p>
        </div>

        {/* 4 Clean Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {BENEFITS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-sm transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                {iconMap[item.icon]}
              </div>
              <h3 className="text-sm font-bold font-display text-slate-900 mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Contrast Strip */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">The Transformation</span>
            <h4 className="text-base sm:text-lg font-bold font-display">
              Traditional Math vs. Master Maths Mind Method
            </h4>
            <p className="text-xs text-slate-300 max-w-xl font-normal">
              Traditional math relies on slow paper memorization. Japanese Soroban trains children to visualize beads in their mind's eye (Anzan), computing 5x faster with 100% accuracy.
            </p>
          </div>

          <a
            href="#programs"
            className="w-full md:w-auto text-center px-5 py-2.5 rounded-xl bg-[#FF5E00] hover:bg-[#E65100] text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap transition shadow-xs shrink-0"
          >
            Explore Programs & Levels ↓
          </a>
        </div>

      </div>
    </section>
  );
}
