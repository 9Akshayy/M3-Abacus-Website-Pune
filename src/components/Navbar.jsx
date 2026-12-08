import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Benefits", href: "#benefits" },
    { name: "Programs", href: "#programs" },
    { name: "Champions", href: "#champions" },
    { name: "Student Portal", href: "#portal" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-sm py-2 sm:py-2.5 border-b border-slate-100' 
        : 'bg-white py-2.5 sm:py-3.5 border-b border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          
          {/* Logo Brand matching mockup */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 min-w-0 group">
            <img
              src="/logo.jpg"
              alt="Master Maths Mind Abacus Academy"
              className="h-9 w-9 sm:h-12 sm:w-12 rounded-lg object-contain shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-lg font-black font-display tracking-tight text-slate-900 leading-tight truncate">
                MASTER MATHS MIND
              </span>
              <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5">
                <span className="text-[9px] sm:text-[11px] font-bold text-[#FF5E00] tracking-wider uppercase whitespace-nowrap">
                  ABACUS ACADEMY
                </span>
                <span className="text-slate-300 text-[10px] sm:text-xs">•</span>
                <span className="bg-slate-100 border border-slate-200 text-slate-600 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap shrink-0">
                  RJ GROUP
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-[#FF5E00] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons matching mockup */}
          <div className="hidden sm:flex items-center gap-3">
            {/* WhatsApp Pill */}
            <a
              href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBF9F1] hover:bg-[#D8F5E5] border border-[#A7F3D0] text-[#059669] text-xs font-bold transition shadow-2xs"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
              <span>WhatsApp</span>
            </a>

            {/* Orange Demo Button */}
            <a
              href="#enquiry"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5E00] hover:bg-[#E65100] text-white text-xs font-black uppercase tracking-wider shadow-md shadow-orange-500/20 transition transform active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>FREE DEMO CLASS</span>
            </a>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden flex items-center gap-1.5 shrink-0">
            <a
              href="#enquiry"
              className="px-3 py-1.5 rounded-full bg-[#FF5E00] text-white font-bold text-[11px] whitespace-nowrap shadow-xs"
            >
              Free Demo
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#FF5E00] transition"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <a
              href="#enquiry"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full py-3 rounded-full bg-[#FF5E00] text-white font-bold text-xs uppercase tracking-wider shadow-sm"
            >
              FREE DEMO CLASS
            </a>
            <a
              href={`https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#EBF9F1] text-[#059669] border border-[#A7F3D0] text-xs font-bold"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
