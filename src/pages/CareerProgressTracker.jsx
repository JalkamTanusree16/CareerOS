import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Trophy,
  Flame,
  Award,
  BookOpen,
  Calendar,
  ChevronRight,
  TrendingUp,
  UserCheck,
  Zap,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { rankingsAPI } from '../services/api';

const initialAchievements = [
  { id: 1, title: 'First Step', description: 'Completed profile setup', icon: '🚀', earned: true },
  { id: 2, title: 'Skill Master', description: 'Added 10+ skills', icon: '⚡', earned: true },
  { id: 3, title: 'Resume Pro', description: 'Achieved 80+ ATS score', icon: '📄', earned: false },
  { id: 4, title: 'Job Hunter', description: 'Applied to 10+ jobs', icon: '🎯', earned: true },
  { id: 5, title: 'Learner', description: 'Completed first course', icon: '📚', earned: true },
  { id: 6, title: 'Streak King', description: 'Maintained 30-day streak', icon: '🔥', earned: false },
  { id: 7, title: 'Project Builder', description: 'Completed 5 projects', icon: '🏗️', earned: true },
  { id: 8, title: 'Interview Ready', description: 'Scored 90+ in mock interview', icon: '🎙️', earned: false },
];

export default function CareerProgressTracker() {
  const { user, addActivity } = useApp();
  const [items, setItems] = useState(initialAchievements);

  const { data: leaderboardData, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => rankingsAPI.getLeaderboard().then(r => r.data),
    staleTime: 1000 * 60 * 2,
  });

  const leaderboardEntries = leaderboardData?.entries || [];

  const totalPoints = user.xp;
  const currentLevel = Math.floor(user.xp / 1000) + 1;
  const xpInLevel = user.xp % 1000;
  const xpNeeded = 1000 - xpInLevel;

  const toggleClaim = (id) => {
    setItems(prev =>
      prev.map((ach) => {
        if (ach.id === id && !ach.earned) {
          addActivity('Unlocked Achievement', ach.title, 'trophy');
          return { ...ach, earned: true };
        }
        return ach;
      })
    );
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Career Tracker</h1>
        <p className="text-sm text-secondary mt-1">
          Gamified career path progress tracker. Earn XP points, claim achievements, and complete streaking goals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: XP Level and Streaks */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* XP level card */}
          <div className="card p-6 border-indigo-500/30 bg-gradient-to-br from-bg-card to-indigo-500/5 shadow-xl flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-indigo-500/30">
                {currentLevel}
              </div>
              <div>
                <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest">Level Rank</span>
                <h3 className="text-xl font-extrabold text-primary">{user.level}</h3>
                <p className="text-xs text-secondary mt-1">{totalPoints} total XP points accumulated</p>
              </div>
            </div>

            <div className="w-full sm:w-64 space-y-2 shrink-0">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-secondary">Level progress</span>
                <span className="font-bold text-primary">{xpInLevel} / 1000 XP</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(xpInLevel / 1000) * 100}%` }}></div>
              </div>
              <span className="text-[10px] text-muted block text-right">{xpNeeded} XP to Level {currentLevel + 1}</span>
            </div>
          </div>

          {/* Achievements grid */}
          <div className="card p-6 space-y-4">
            <h4 className="font-bold text-sm text-primary flex items-center gap-1.5">
              <Award className="h-4.5 w-4.5 text-indigo-400" />
              Achievements Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((ach) => (
                <div
                  key={ach.id}
                  onClick={() => toggleClaim(ach.id)}
                  className={`p-3.5 rounded-2xl border flex gap-3 text-xs items-center cursor-pointer transition-all ${
                    ach.earned
                      ? 'bg-emerald-500/5 border-emerald-500/20'
                      : 'bg-secondary/40 border-subtle hover:border-indigo-500/30'
                  }`}
                >
                  <span className="text-2xl shrink-0">{ach.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-primary truncate">{ach.title}</h5>
                    <p className="text-[10px] text-secondary truncate mt-0.5">{ach.description}</p>
                  </div>
                  {ach.earned ? (
                    <span className="badge badge-emerald text-[9px] shrink-0">Claimed</span>
                  ) : (
                    <span className="badge badge-indigo text-[9px] shrink-0 font-bold hover:bg-indigo-600 transition-colors">Unlock</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Gamified Milestone path timeline */}
          <div className="card p-6 space-y-4">
            <h4 className="font-bold text-sm text-primary">Milestone Progress timeline</h4>
            <div className="relative border-l border-subtle pl-6 ml-2 space-y-5">
              <div className="relative">
                <span className="absolute -left-8 top-1 h-4.5 w-4.5 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                <h5 className="font-bold text-xs text-primary leading-none">Completed Profile & Skills Index</h5>
                <span className="text-[10px] text-muted mt-1 block">Completed on Week 1</span>
              </div>
              <div className="relative">
                <span className="absolute -left-8 top-1 h-4.5 w-4.5 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                <h5 className="font-bold text-xs text-primary leading-none">Scored 80+ ATS score on resume upload</h5>
                <span className="text-[10px] text-muted mt-1 block">Completed on Week 2</span>
              </div>
              <div className="relative">
                <span className="absolute -left-8 top-1 h-4.5 w-4.5 rounded-full bg-secondary border border-subtle flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
                </span>
                <h5 className="font-bold text-xs text-indigo-400 leading-none">Clear system design mock modules</h5>
                <span className="text-[10px] text-muted mt-1 block">Active task (25% progress)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Streaks and Leaderboard */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Streak tracker Widget */}
          <div className="card p-6 flex flex-col justify-between bg-gradient-to-br from-bg-card to-indigo-500/5 border-indigo-500/20">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-primary">Streak Tracker</h4>
              <Flame className="h-5 w-5 text-amber-500 animate-pulse" />
            </div>
            <div className="my-5 text-center">
              <span className="text-5xl font-black text-primary">{user.streak}</span>
              <span className="text-xs text-secondary block mt-1">Days active streak</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-[9px] text-muted bg-secondary/50 p-2 rounded-xl border border-subtle">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 items-center">
                  <span>{day}</span>
                  <span className={`h-4.5 w-4.5 rounded-md flex items-center justify-center text-[8px] font-bold ${
                    idx < 5 ? 'bg-amber-500 text-white shadow shadow-amber-500/30' : 'bg-card border border-subtle'
                  }`}>
                    {idx < 5 ? '✓' : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard panel */}
          <div className="card p-6 flex-1 flex flex-col">
            <h4 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
              <Trophy className="h-4 w-4 text-amber-500" />
              Developer Leaderboard
            </h4>
            <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto scrollbar-thin">
              {isLoading ? (
                <div className="py-8 text-center text-xs text-muted animate-pulse">Loading Leaderboard...</div>
              ) : leaderboardEntries.map((leader) => (
                <div
                  key={leader.rank}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs ${
                    leader.isUser
                      ? 'bg-indigo-500/10 border-indigo-500/30 font-bold'
                      : 'bg-secondary/40 border-transparent'
                  }`}
                >
                  <span className="font-bold text-secondary w-5 text-center shrink-0">#{leader.rank}</span>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-primary truncate leading-tight flex items-center gap-1">
                      {leader.name}
                      {leader.badge && <span>{leader.badge}</span>}
                    </h5>
                    <span className="text-[9px] text-muted block mt-0.5">{leader.role}</span>
                  </div>
                  <span className="font-extrabold text-indigo-400 shrink-0">{leader.score} XP</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
