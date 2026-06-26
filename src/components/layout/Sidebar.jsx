import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Brain,
  Briefcase,
  FileText,
  Zap,
  Map,
  Code,
  Mic,
  DollarSign,
  MessageSquare,
  GraduationCap,
  Trophy,
  User,
  LogOut,
  Sparkles
} from 'lucide-react';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/prediction', label: 'Career Prediction', icon: Brain },
  { path: '/jobs', label: 'Job Matching', icon: Briefcase },
  { path: '/resume', label: 'Resume Analyzer', icon: FileText },
  { path: '/skill-gap', label: 'Skill Gap Analysis', icon: Zap },
  { path: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { path: '/projects', label: 'Project Recommendations', icon: Code },
  { path: '/interview', label: 'Interview Readiness', icon: Mic },
  { path: '/salary', label: 'Salary Predictor', icon: DollarSign },
  { path: '/coach', label: 'AI Career Coach', icon: MessageSquare },
  { path: '/internships', label: 'Internship Explorer', icon: GraduationCap },
  { path: '/tracker', label: 'Career Progress Tracker', icon: Trophy },
  { path: '/settings', label: 'Profile Settings', icon: User },
];

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-subtle bg-secondary transition-transform duration-300 xl:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-16 items-center gap-2 border-b border-subtle px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold text-lg shadow-lg shadow-indigo-500/20">
          C
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            CareerOS
          </span>
          <span className="ml-1 text-[10px] font-semibold text-indigo-400 uppercase tracking-widest block leading-none">
            AI Mentor
          </span>
        </div>
      </div>

      <nav className="flex flex-col gap-1 overflow-y-auto px-4 py-6 scrollbar-thin" style={{ height: 'calc(100vh - 8rem)' }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 w-full border-t border-subtle bg-secondary/80 p-4 backdrop-blur-md">
        <Link
          to="/"
          className="flex w-full items-center gap-3 rounded-xl border border-subtle p-2 text-sm font-medium text-secondary hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/20 transition-all duration-200"
        >
          <LogOut className="h-4 w-4 text-rose-500" />
          <span className="text-primary hover:text-rose-400 transition-colors">Exit to Landing</span>
        </Link>
      </div>
    </aside>
  );
}
