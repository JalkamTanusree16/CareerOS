import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Plus,
  Briefcase,
  FileText,
  Map,
  MessageSquare,
  X,
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function FloatingActionHub() {
  const [isOpen, setIsOpen] = useState(false);
  const [showQuickChat, setShowQuickChat] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hi! Ask me anything about your resume, skills, or job market.' }
  ]);
  const [input, setInput] = useState('');
  const navigate = useNavigate();
  const { addActivity } = useApp();

  const toggleOpen = () => setIsOpen(!isOpen);

  const speedDialItems = [
    {
      label: 'Ask AI Coach',
      icon: MessageSquare,
      color: 'bg-purple-600',
      action: () => {
        setShowQuickChat(true);
        setIsOpen(false);
      }
    },
    {
      label: 'Analyze Resume',
      icon: FileText,
      color: 'bg-indigo-600',
      action: () => {
        navigate('/resume');
        setIsOpen(false);
      }
    },
    {
      label: 'Find Jobs',
      icon: Briefcase,
      color: 'bg-cyan-600',
      action: () => {
        navigate('/jobs');
        setIsOpen(false);
      }
    },
    {
      label: 'Generate Roadmap',
      icon: Map,
      color: 'bg-emerald-600',
      action: () => {
        navigate('/roadmap');
        setIsOpen(false);
      }
    }
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    addActivity('Chatted with AI Hub', 'Asked about: ' + input.slice(0, 20) + '...');

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: `Based on your profile, I recommend updating your React skills. If you'd like more details, visit the full AI Career Coach page!` }
      ]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Speed Dial */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* Speed Dial Menu Items */}
        <AnimatePresence>
          {isOpen && (
            <div className="flex flex-col items-end gap-2 mb-2">
              {speedDialItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <span className="rounded-lg bg-card border border-subtle px-2 py-1 text-xs font-semibold text-primary shadow-lg">
                      {item.label}
                    </span>
                    <button
                      onClick={item.action}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-white shadow-xl hover:scale-115 active:scale-95 transition-all ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Main Floating Trigger Button */}
        <button
          onClick={toggleOpen}
          className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all relative ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          {isOpen ? <Plus className="h-6 w-6" /> : <Sparkles className="h-6 w-6 animate-pulse" />}
        </button>
      </div>

      {/* Floating AI Assistant Chat Window */}
      <AnimatePresence>
        {showQuickChat && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-40 w-80 sm:w-96 rounded-2xl border border-subtle bg-card shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-indigo-200" />
                <div>
                  <h4 className="font-bold text-sm">CareerOS Assistant</h4>
                  <span className="text-[10px] text-indigo-200">Online & Ready</span>
                </div>
              </div>
              <button
                onClick={() => setShowQuickChat(false)}
                className="rounded-lg p-1 hover:bg-white/10 transition-colors text-white/80 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="h-64 p-4 overflow-y-auto scrollbar-thin flex flex-col gap-3 bg-secondary/50">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-none'
                        : 'bg-card border border-subtle text-primary rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-subtle bg-card flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 input-field"
              />
              <button
                type="submit"
                className="btn-primary p-2 flex items-center justify-center shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
