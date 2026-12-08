import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrainScience from './components/BrainScience';
import Courses from './components/Courses';
import ChampionsShowcase from './components/ChampionsShowcase';
import StudentDashboard from './components/StudentDashboard';
import EnquiryForm from './components/EnquiryForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#FF5E00] selection:text-white relative overflow-x-hidden w-full">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <BrainScience />
        <Courses />
        <ChampionsShowcase />
        <StudentDashboard />
        <EnquiryForm />
        <Testimonials />
      </main>

      <Footer />

      {/* Unified Professional Floating Action Dock (WhatsApp + AI Chatbot) */}
      <FloatingActions />
    </div>
  );
}
