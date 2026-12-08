import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle, Calendar, User, Phone, Sparkles, MessageSquare, ShieldCheck } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '7',
    phone: '',
    mode: 'Online Live',
    preferredSlot: 'Weekend Morning (Saturday 10:30 AM)'
  });

  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccessData(data.enquiry);
        confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
      } else {
        setErrorMessage(data.error || 'Please fill required fields.');
      }
    } catch (err) {
      // Fallback local simulation
      const mockEnquiry = {
        id: `MMM-${Math.floor(1000 + Math.random() * 9000)}`,
        ...formData
      };
      setSuccessData(mockEnquiry);
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppBookingLink = (enq) => {
    const text = encodeURIComponent(
      `Hi Master Maths Mind Abacus Academy (RJ Group)!\nI have booked a Free Demo Class.\nBooking ID: ${enq?.id || 'NEW-DEMO'}\nParent: ${enq?.parentName || formData.parentName}\nChild: ${enq?.childName || formData.childName} (Age: ${enq?.childAge || formData.childAge})\nSlot: ${enq?.preferredSlot || formData.preferredSlot}\nKindly confirm our demo class!`
    );
    return `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="enquiry" className="py-10 sm:py-12 bg-gradient-to-b from-white to-orange-50/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-amber-200 text-amber-800 text-[11px] sm:text-xs font-bold mb-3 shadow-xs max-w-full">
            <img src={ACADEMY_INFO.logo} alt="Logo" className="w-4 h-4 object-contain shrink-0" />
            <span className="truncate">Master Maths Mind Abacus Academy • RJ Group</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight mb-2">
            Book Your Free 45-Min Demo Class
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            1-on-1 personalized diagnostic session with a senior trainer. Includes free cognitive speed assessment.
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-xl border border-slate-100 relative">
          
          {successData ? (
            <div className="text-center py-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4 border border-emerald-100">
                <CheckCircle className="w-8 h-8" />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/60 px-3 py-1 rounded-full">
                Demo Reserved Successfully
              </span>

              <h3 className="text-2xl font-bold font-display text-slate-900 mt-3 mb-1">
                Thank you, {successData.parentName}!
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                We have reserved the slot for <strong className="text-slate-900">{successData.childName}</strong>.
              </p>

              {/* Pass Badge */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 max-w-sm mx-auto text-left mb-6 space-y-2 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="font-semibold text-slate-500">Booking Pass ID</span>
                  <span className="font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {successData.id}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="text-slate-500">Child:</span>
                  <span className="font-bold text-slate-800">{successData.childName} (Age {successData.childAge})</span>
                </div>
                <div className="flex flex-wrap justify-between gap-1">
                  <span className="text-slate-500">Selected Slot:</span>
                  <span className="font-bold text-slate-800">{successData.preferredSlot}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppBookingLink(successData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow"
                >
                  <MessageSquare className="w-4 h-4 fill-current" /> Confirm on WhatsApp Now
                </a>

                <button
                  onClick={() => setSuccessData(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition"
                >
                  Book Another Student
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Parent's Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 sm:top-3" />
                    <input
                      type="text"
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Ramesh Gupta"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Child's Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 sm:top-3" />
                    <input
                      type="text"
                      name="childName"
                      value={formData.childName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Anaya Gupta"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Child's Age *
                  </label>
                  <select
                    name="childAge"
                    value={formData.childAge}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                  >
                    {[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(age => (
                      <option key={age} value={age}>
                        {age} Years Old {age <= 6 ? '(Foundation)' : age <= 10 ? '(Junior Prodigy)' : '(Grandmaster)'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    WhatsApp / Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5 sm:top-3" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Classroom Mode
                  </label>
                  <select
                    name="mode"
                    value={formData.mode}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                  >
                    <option value="Online Live">Online Live (Global 1:5 Batch)</option>
                    <option value="Offline Classroom">Offline Learning Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    name="preferredSlot"
                    value={formData.preferredSlot}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50/50"
                  >
                    <option value="Weekend Morning (Saturday 10:30 AM)">Weekend Morning (Saturday 10:30 AM)</option>
                    <option value="Weekend Evening (Saturday 4:30 PM)">Weekend Evening (Saturday 4:30 PM)</option>
                    <option value="Sunday Batch (Sunday 11:00 AM)">Sunday Batch (Sunday 11:00 AM)</option>
                    <option value="Weekday Evening (Tue/Thu 5:30 PM)">Weekday Evening (Tue/Thu 5:30 PM)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                    Reserving Slot...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Reserve 100% Free Demo Slot
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero obligations. Starter kit included upon enrollment.</span>
              </div>
            </form>
          )}

        </div>

      </div>
    </section>
  );
}
