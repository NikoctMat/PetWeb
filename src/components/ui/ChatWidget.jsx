import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MessageCircle, Phone, Send, Sparkles, X } from 'lucide-react';
import { clinicConfig } from '../../config/clinicConfig';

const SEED_QUESTIONS = [
  {
    id: 'hours',
    question: 'What are your opening hours?',
    answer:
      'We are open Monday–Friday 8:00 AM – 6:00 PM and Saturday 9:00 AM – 3:00 PM. Closed Sundays.',
  },
  {
    id: 'book',
    question: 'How do I book a wellness visit?',
    answer:
      'Click "Book an Appointment" to submit your preferred day and pet details, or send your request directly via WhatsApp.',
  },
  {
    id: 'cats',
    question: 'Do you have quiet areas for cats?',
    answer:
      'Yes! We have separate quiet spaces for cats and dogs along with calm, low-stress 30–45 minute exam rooms.',
  },
  {
    id: 'pricing',
    question: 'What are the examination fees?',
    answer:
      'General wellness examinations start at $65. We always provide transparent care plans and upfront estimates before any procedure.',
  },
];

export function ChatWidget({ onBookClick }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hi there! Welcome to ${clinicConfig.brand.name}. Ask me anything about appointments, opening hours, or pet care.`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message whenever messages change or typing state changes
  const scrollToBottom = (behavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    if (open) {
      scrollToBottom('auto');
    }
  }, [open]);

  useEffect(() => {
    scrollToBottom('smooth');
  }, [messages, isTyping]);

  const getTimeString = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addBotResponse = (replyText, showBook = false) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: replyText,
          showBook,
          time: getTimeString(),
        },
      ]);
    }, 450);
  };

  const handleSeedClick = (seed) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: seed.question, time: getTimeString() },
    ]);
    addBotResponse(seed.answer, seed.id === 'book' || seed.id === 'pricing');
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply =
      'Thanks for reaching out! For specific questions, you can request an appointment with our veterinary team or give us a quick call.';
    let showBook = true;

    if (lower.includes('hour') || lower.includes('open') || lower.includes('time') || lower.includes('sunday')) {
      reply = SEED_QUESTIONS[0].answer;
      showBook = false;
    } else if (lower.includes('cat') || lower.includes('quiet') || lower.includes('stress') || lower.includes('dog')) {
      reply = SEED_QUESTIONS[2].answer;
      showBook = false;
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('fee')) {
      reply = SEED_QUESTIONS[3].answer;
      showBook = true;
    } else if (lower.includes('book') || lower.includes('appointment') || lower.includes('visit') || lower.includes('schedule')) {
      reply = SEED_QUESTIONS[1].answer;
      showBook = true;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed, time: getTimeString() },
    ]);
    setInput('');
    addBotResponse(reply, showBook);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex w-[335px] sm:w-[375px] flex-col overflow-hidden rounded-3xl border-2 border-[#E8E0D3] bg-[#FAF7EF] shadow-2xl"
            role="dialog"
            aria-label="Clinic assistant chat"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E0D3] bg-white px-4 py-3.5 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F07816] text-white shadow-xs">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {/* Live status dot */}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#171717]">
                    {clinicConfig.brand.name} Assistant
                  </p>
                  <p className="text-[11px] font-medium text-emerald-700">Online • Typically replies instantly</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#71685E] transition hover:bg-[#FAF7EF] hover:text-[#171717]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Action Bar */}
            <div className="flex items-center justify-between border-b border-[#E8E0D3]/80 bg-[#F3ECE0]/50 px-4 py-2 text-xs">
              <span className="font-semibold text-[#71685E]">Quick Help:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onBookClick();
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#171717] border border-[#E8E0D3] transition hover:border-[#F07816] hover:text-[#F07816]"
                >
                  <Calendar className="h-3 w-3 text-[#F07816]" />
                  Book Visit
                </button>
                <a
                  href={clinicConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#171717] border border-[#E8E0D3] transition hover:border-[#F07816] hover:text-[#F07816]"
                >
                  <Phone className="h-3 w-3 text-[#F07816]" />
                  Call Us
                </a>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="no-scrollbar h-[290px] space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                      msg.sender === 'user'
                        ? 'bg-[#F07816] text-white rounded-tr-xs'
                        : 'border border-[#E8E0D3] bg-white text-[#171717] rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[10px] text-[#A3988C]">{msg.time}</span>

                  {msg.showBook && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onBookClick();
                      }}
                      className="mt-1.5 cursor-pointer rounded-full border border-[#D96508] bg-[#F07816] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#D96508]"
                    >
                      Open Appointment Form →
                    </button>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-1.5 rounded-2xl border border-[#E8E0D3] bg-white px-3.5 py-2.5 w-fit">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F07816]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F07816] [animation-delay:0.18s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F07816] [animation-delay:0.36s]" />
                </div>
              )}

              {/* Anchor for auto-scroll */}
              <div ref={messagesEndRef} />
            </div>

            {/* Seed / Suggestion Pills */}
            <div className="border-t border-[#E8E0D3]/80 bg-white/70 px-3.5 py-2.5">
              <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#71685E]">
                Suggested Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SEED_QUESTIONS.map((seed) => (
                  <button
                    key={seed.id}
                    type="button"
                    onClick={() => handleSeedClick(seed)}
                    className="cursor-pointer rounded-full border border-[#E8E0D3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] transition hover:border-[#F07816] hover:text-[#F07816] active:scale-95"
                  >
                    {seed.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#E8E0D3] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about hours, visits, or care..."
                className="h-10 flex-1 rounded-full border border-[#E8E0D3] bg-[#FAF7EF] px-4 text-xs text-[#171717] placeholder:text-[#71685E]/70 focus:border-[#F07816] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F07816] text-white shadow-xs transition hover:bg-[#D96508] active:scale-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button with notification badge */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close clinic chat' : 'Open clinic chat'}
          className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#D96508] bg-[#F07816] text-white shadow-[0_4px_0_0_#C25604,0_10px_24px_-4px_rgba(240,120,22,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F58222] hover:shadow-[0_6px_0_0_#C25604,0_14px_26px_-4px_rgba(240,120,22,0.5)] active:translate-y-0.5"
        >
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>

        {/* Small pulse indicator when closed */}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F07816] opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-[#F07816]" />
          </span>
        )}
      </div>
    </div>
  );
}
