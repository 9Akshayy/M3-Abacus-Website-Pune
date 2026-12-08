import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles, MessageCircle } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

export default function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Welcome to **Master Maths Mind Abacus Academy (RJ Group)**!\n\nI am your AI Admissions Counselor. How can I assist you with our programs or demo class today?",
      suggestions: [
        "Book Free Demo Class",
        "Programs & Age Groups",
        "Tuition & Fees",
        "Chat with Counselor on WhatsApp"
      ],
      time: "Just now"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [messages, isChatOpen]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    const userMsg = {
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();
      
      if (response.ok && data.reply) {
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            {
              sender: 'bot',
              text: data.reply.text,
              suggestions: data.reply.suggestions || [],
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
          ]);
          setIsTyping(false);
        }, 400);
      } else {
        throw new Error("Invalid reply");
      }
    } catch (err) {
      setTimeout(() => {
        let replyText = "Master Maths Mind Abacus Academy (RJ Group) provides certified Japanese Soroban mental math for ages 4–14! Our students calculate 5x faster with lifelong photographic memory.";
        let suggestions = ["Book Free Demo", "Tuition & Fees", "Chat on WhatsApp"];

        const q = text.toLowerCase();
        if (q.includes("demo") || q.includes("free")) {
          replyText = "🎉 We offer a 100% Free 45-minute 1-on-1 Diagnostic Demo Class! Scroll to the Enquiry form or chat on WhatsApp to confirm your slot.";
        } else if (q.includes("fee") || q.includes("cost")) {
          replyText = "💰 Transparent tuition starting at ₹1,499 / month in small 1:5 live batches, including the authentic physical Soroban starter kit delivered home!";
        } else if (q.includes("age")) {
          replyText = "👶 We enroll students aged 4 to 14 years across 3 core levels: Foundation (4-6), Prodigy (7-10), and Grandmaster (11-14).";
        }

        setMessages(prev => [
          ...prev,
          {
            sender: 'bot',
            text: replyText,
            suggestions,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        setIsTyping(false);
      }, 400);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.toLowerCase().includes("whatsapp")) {
      window.open(
        `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(ACADEMY_INFO.whatsappMessage)}`,
        '_blank'
      );
      return;
    }
    if (suggestion.toLowerCase().includes("demo") || suggestion.toLowerCase().includes("enquiry")) {
      const enquiryEl = document.getElementById("enquiry");
      if (enquiryEl) {
        enquiryEl.scrollIntoView({ behavior: 'smooth' });
        setIsChatOpen(false);
        return;
      }
    }
    handleSend(suggestion);
  };

  const whatsappUrl = `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(
    ACADEMY_INFO.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3.5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-1.75rem)]">
      
      {/* Chat Window Modal */}
      {isChatOpen && (
        <div className="w-[calc(100vw-1.75rem)] sm:w-[360px] h-[460px] max-h-[72dvh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden mb-2 animate-fadeIn">
          
          {/* Header */}
          <div className="bg-slate-900 p-3.5 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={ACADEMY_INFO.logoFull}
                alt="Logo"
                className="w-8 h-8 rounded-lg bg-white p-0.5 object-contain"
              />
              <div>
                <h3 className="font-bold text-xs leading-tight font-display text-white">
                  Master Maths Mind AI
                </h3>
                <p className="text-[10px] text-amber-400">RJ Group • Admissions Desk</p>
              </div>
            </div>

            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white/80 transition"
              title="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-2.5 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#FF5E00] text-white font-medium rounded-br-none'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 mt-0.5 px-1">{msg.time}</span>

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1 max-w-[90%]">
                    {msg.suggestions.map((sug, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSuggestionClick(sug)}
                        className="text-[10px] px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-950 border border-orange-200 transition font-medium text-left"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-3 py-1.5 w-14">
                <div className="w-1.5 h-1.5 bg-[#FF5E00] rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-[#FF5E00] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-[#FF5E00] rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-2.5 border-t border-slate-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about fees, demo, curriculum..."
                className="flex-1 px-3 py-1.5 text-base sm:text-xs bg-slate-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#FF5E00] border border-slate-200"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="p-2 rounded-xl bg-[#FF5E00] hover:bg-orange-600 text-white disabled:opacity-40 transition shadow-2xs"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Floating Buttons Stack - Aligned Professionally on Bottom-Right */}
      <div className="flex flex-col items-end gap-2.5">
        
        {/* WhatsApp Floating Action Button */}
        <div className="flex items-center gap-2 group">
          <span className="hidden sm:inline-block opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-900 text-white text-[11px] font-bold py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap">
            Chat on WhatsApp
          </span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95 border-2 border-white cursor-pointer"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
            </svg>
          </a>
        </div>

        {/* AI Chatbot Floating Button */}
        <div className="flex items-center gap-2 group">
          <span className="hidden sm:inline-block opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-900 text-white text-[11px] font-bold py-1 px-2.5 rounded-lg shadow-md whitespace-nowrap">
            {isChatOpen ? 'Close Chat' : 'Ask Admissions AI'}
          </span>
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95 border-2 border-amber-400 cursor-pointer relative"
            aria-label="Toggle AI Admissions Assistant"
            title="Ask AI Assistant"
          >
            {isChatOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <img
                src={ACADEMY_INFO.logoFull}
                alt="AI Chatbot"
                className="w-7 h-7 object-contain rounded-full bg-white p-0.5"
              />
            )}
            {!isChatOpen && (
              <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900 absolute top-0 right-0 animate-pulse"></span>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
