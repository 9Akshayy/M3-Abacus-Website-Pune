import React, { useState } from 'react';
import { IMAGES, ACADEMY_INFO } from '../data/academyData';
import { Trophy, Flame, Zap, Target, Play, Award, CheckCircle, Video } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StudentDashboard() {
  const [drillRunning, setDrillRunning] = useState(false);
  const [drillResult, setDrillResult] = useState(null);

  const student = IMAGES.dashboardStudent;

  const runFlashDrill = () => {
    setDrillRunning(true);
    setDrillResult(null);
    setTimeout(() => {
      setDrillRunning(false);
      setDrillResult({
        score: "10/10 Correct",
        speed: "1.1s average",
        accuracy: "100%"
      });
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }, 1800);
  };

  return (
    <section id="portal" className="py-10 sm:py-12 bg-slate-900 text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
            Student & Parent Learning Portal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight mt-3 mb-2">
            Track Real-Time Math Progress
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Personalized dashboard with daily speed drills, accuracy analytics, and verified level progression.
          </p>
        </div>

        {/* Dashboard Card Container */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            
            {/* Left: Student Profile Card with Attractive Child Photo */}
            <div className="lg:col-span-4 bg-slate-900/90 border border-slate-700 rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center">
              
              <div className="relative mb-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-amber-500 shadow-lg">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-2 -right-1 bg-emerald-500 text-slate-950 font-black text-[9px] uppercase px-2 py-0.5 rounded-full border-2 border-slate-900">
                  Active
                </span>
              </div>

              <h3 className="text-xl font-bold font-display text-white">{student.name}</h3>
              <p className="text-xs text-amber-400 font-semibold mb-1">{student.level} • Age {student.age}</p>
              <p className="text-[11px] text-slate-400 mb-4">Academy ID: #MMM-2026-88</p>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 justify-center w-full pt-3 border-t border-slate-800">
                <span className="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 text-[10px] font-medium border border-slate-700 flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-400" /> Anzan Wizard
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-800 text-emerald-300 text-[10px] font-medium border border-slate-700 flex items-center gap-1">
                  <Trophy className="w-3 h-3 text-emerald-400" /> State Medalist
                </span>
              </div>

              {/* Next Live Class */}
              <div className="w-full mt-5 bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 text-left text-xs">
                <div className="flex items-center justify-between text-slate-300 font-semibold mb-1">
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <Video className="w-3.5 h-3.5" /> Next Live Batch
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold">Tomorrow</span>
                </div>
                <div className="font-bold text-white text-xs">Level 3: Flash Mental Anzan</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Saturday, 10:30 AM (1:5 Ratio)</div>
              </div>
            </div>

            {/* Right: Clean Metric Badges & Flash Drill */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-6">
              
              {/* 4 Clean Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
                <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-amber-400 mb-1.5">
                    <Zap className="w-4 h-4" />
                    <span className="text-[9px] uppercase font-bold text-slate-400">Avg Speed</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white">{student.speed}</div>
                  <p className="text-[10px] text-slate-400 mt-0.5">per mental calculation</p>
                </div>

                <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-emerald-400 mb-1.5">
                    <Target className="w-4 h-4" />
                    <span className="text-[9px] uppercase font-bold text-slate-400">Accuracy</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white">{student.accuracy}</div>
                  <p className="text-[10px] text-slate-400 mt-0.5">across 500+ questions</p>
                </div>

                <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-orange-400 mb-1.5">
                    <Flame className="w-4 h-4" />
                    <span className="text-[9px] uppercase font-bold text-slate-400">Streak</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white">{student.streak}</div>
                  <p className="text-[10px] text-slate-400 mt-0.5">daily practice streak</p>
                </div>

                <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 sm:p-4">
                  <div className="flex items-center justify-between text-blue-400 mb-1.5">
                    <Trophy className="w-4 h-4" />
                    <span className="text-[9px] uppercase font-bold text-slate-400">Sums Solved</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-black font-display text-white">{student.solved}</div>
                  <p className="text-[10px] text-slate-400 mt-0.5">verified computations</p>
                </div>
              </div>

              {/* Flash Sprint Interactive Simulation Box */}
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div>
                  <h4 className="text-base font-bold font-display text-white">
                    Simulate 10-Second Flash Anzan Speed Drill
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Experience how students compute without pencil, paper, or calculator.
                  </p>
                </div>

                <button
                  onClick={runFlashDrill}
                  disabled={drillRunning}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 cursor-pointer shadow-md"
                >
                  {drillRunning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                      Simulating Sprint...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Run Test Sprint
                    </>
                  )}
                </button>
              </div>

              {drillResult && (
                <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs animate-fadeIn">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Completed: {drillResult.score} at {drillResult.speed}!</span>
                  </div>
                  <a href="#enquiry" className="text-amber-400 font-bold underline hover:text-amber-300">
                    Book Free Demo →
                  </a>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
