import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Plus,
  RefreshCw,
  HelpCircle,
  BookOpen,
  FileText,
  Mic
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { coachAPI } from '../services/api';

export default function AICareerCoach() {
  const { addActivity } = useApp();
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello! I am your CareerOS AI coach. I can help you analyze skill gaps, polish resume bullet points, prepare for mock interviews, or chart learning roadmaps. Ask me anything!",
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const { data: chatSuggestedPrompts = [] } = useQuery({
    queryKey: ['coachPrompts'],
    queryFn: () => coachAPI.getPrompts().then(r => r.data),
    staleTime: 1000 * 60 * 60, // long cache since prompts don't change often
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setTyping(true);

    addActivity('Chatted with AI Coach', `Question: ${textToSend.slice(0, 25)}...`, 'message-square');

    // Simulate AI response based on keywords
    setTimeout(() => {
      let reply = "That is an excellent career planning question. Based on your current profile containing React, TypeScript, and AWS, I recommend prioritizing system design principles next. You should also work on distributed task queue projects to expand your resume's technical impact score.";
      
      const lower = textToSend.toLowerCase();
      if (lower.includes('resume') || lower.includes('ats')) {
        reply = "To improve your resume ATS compatibility: \n1. Inject exact keyword phrases matching target job descriptions.\n2. Quantify achievements (e.g. 'reduced latency by 35%').\n3. Keep layout clean and avoid complex multi-column grid styles that parser engines might skip.";
      } else if (lower.includes('interview') || lower.includes('system design')) {
        reply = "For System Design interviews, organize your response into four phases: \n1. Clarify requirements & estimate capacity parameters.\n2. Design high-level components (API layer, App layer, Databases).\n3. Deep-dive into cache policies, load balancers, and partition keys.\n4. Analyze bottlenecks and single-point failures.";
      } else if (lower.includes('salary') || lower.includes('negotiate')) {
        reply = "When negotiating compensation packages: \n1. Never anchor first; request their budget bracket.\n2. Back your value using market data from our Salary Predictor tool.\n3. Keep in mind non-cash components like joining bonuses, equity, and health benefits.";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setTyping(false);
    }, 1500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">AI Career Coach</h1>
        <p className="text-sm text-secondary mt-1">
          Chat with your private AI advisor for specialized career roadmaps, mock coding questions, or resume layout pointers.
        </p>
      </div>

      {/* Main Chat client window */}
      <div className="flex-1 card overflow-hidden flex flex-col bg-secondary/20">
        
        {/* Header indicator */}
        <div className="flex items-center justify-between p-4 border-b border-subtle bg-secondary/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-primary">CareerOS AI Advisor</h4>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Active and Analyzing
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setMessages([{
                sender: 'ai',
                text: "Hello! I am your CareerOS AI coach. I can help you analyze skill gaps, polish resume bullet points, prepare for mock interviews, or chart learning roadmaps. Ask me anything!"
              }]);
              addActivity('Cleared AI Coach Chat', 'Reset chat window state');
            }}
            className="btn-secondary text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reset Chat
          </button>
        </div>

        {/* Chat message bubbles */}
        <div className="flex-1 p-6 overflow-y-auto scrollbar-thin flex flex-col gap-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 text-white ${
                  msg.sender === 'user' ? 'bg-indigo-600' : 'bg-secondary border border-subtle'
                }`}
              >
                {msg.sender === 'user' ? <User className="h-4.5 w-4.5" /> : <Bot className="h-4.5 w-4.5 text-indigo-400" />}
              </div>
              <div
                className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-none'
                    : 'bg-card border border-subtle text-primary rounded-tl-none'
                }`}
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="h-8 w-8 rounded-lg bg-secondary border border-subtle flex items-center justify-center shrink-0">
                <Bot className="h-4.5 w-4.5 text-indigo-400" />
              </div>
              <div className="bg-card border border-subtle text-primary rounded-2xl rounded-tl-none p-4 flex gap-1.5 items-center">
                <span className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="h-2.5 w-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested prompts list */}
        <div className="p-4 border-t border-subtle bg-secondary/35">
          <span className="text-[10px] text-muted font-bold uppercase tracking-wider block mb-2">Suggested Prompt Options</span>
          <div className="flex flex-wrap gap-2">
            {chatSuggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="text-[11px] font-semibold text-secondary hover:text-indigo-400 bg-card border border-subtle hover:border-indigo-500/30 rounded-xl px-3 py-1.5 text-left transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input box form */}
        <form onSubmit={handleFormSubmit} className="p-4 border-t border-subtle bg-card flex gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your career question..."
            className="flex-1 input-field"
            required
          />
          <button
            type="submit"
            className="btn-primary px-5 flex items-center gap-1.5 shrink-0"
          >
            <span>Send Message</span>
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
