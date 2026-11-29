import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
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
      'Click "Book an Appointment" anywhere on the page to submit your preferred day and pet details, or send your request via WhatsApp.',
  },
  {
    id: 'cats',
    question: 'Do you have quiet areas for cats?',
    answer:
      'Yes! We use separate quiet waiting spaces for cats and dogs along with calm, unhurried 30–45 minute exam rooms.',
  },
];

export function ChatWidget({ onBookClick }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hi! Welcome to ${clinicConfig.brand.name}. Tap a quick question below or send us a note.`,
    },
  ]);
  const [input, setInput] = useState('');

  const handleSeedClick = (seed) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: seed.question },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: seed.answer, showBook: seed.id === 'book' },
    ]);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply =
      'Thanks for reaching out! For clinic scheduling or general questions, you can request an appointment below or call (555) 234-5678.';
    let showBook = true;

    if (lower.includes('hour') || lower.includes('open')) {
      reply = SEED_QUESTIONS[0].answer;
      showBook = false;
    } else if (lower.includes('cat') || lower.includes('quiet') || lower.includes('stress')) {
      reply = SEED_QUESTIONS[2].answer;
      showBook = false;
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply, showBook },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex w-[330px] flex-col overflow-hidden rounded-3xl border border-[#E8E0D3] bg-[#FAF7EF] shadow-2xl sm:w-[360px]"
            role="dialog"
            aria-label="Clinic quick message window"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E0D3] bg-white px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F07816] text-white">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#171717]">
                    {clinicConfig.brand.name} Assistant
                  </p>
                  <p className="text-[11px] text-[#71685E]">Clinic Concierge</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close message window"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#71685E] transition hover:bg-[#FAF7EF] hover:text-[#171717]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="no-scrollbar max-h-64 space-y-2.5 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#F07816] text-white'
                        : 'border border-[#E8E0D3] bg-white text-[#171717]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.showBook && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onBookClick();
                      }}
                      className="mt-1.5 cursor-pointer rounded-full bg-[#DDF0DF] px-3 py-1 text-[11px] font-semibold text-[#171717] transition hover:bg-[#cde6d0]"
                    >
                      Open Appointment Request →
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* 3 Seed Questions */}
            <div className="border-t border-[#E8E0D3]/80 bg-white/60 px-4 py-2.5">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#71685E]">
                Quick Questions
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SEED_QUESTIONS.map((seed) => (
                  <button
                    key={seed.id}
                    type="button"
                    onClick={() => handleSeedClick(seed)}
                    className="cursor-pointer rounded-full border border-[#E8E0D3] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] transition hover:border-[#F07816] hover:text-[#F07816]"
                  >
                    {seed.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#E8E0D3] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about hours, visits, or care..."
                className="h-9 flex-1 rounded-full border border-[#E8E0D3] bg-[#FAF7EF] px-3.5 text-xs text-[#171717] placeholder:text-[#71685E]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F07816] text-white transition hover:bg-[#D96508]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button with tactile depth */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close clinic chat' : 'Open clinic chat'}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#D96508] bg-[#F07816] text-white shadow-[0_4px_0_0_#C25604,0_10px_24px_-4px_rgba(240,120,22,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F58222] hover:shadow-[0_6px_0_0_#C25604,0_14px_26px_-4px_rgba(240,120,22,0.5)] active:translate-y-0.5"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
