import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Map,
  BookOpen,
  CheckCircle,
  Clock,
  Circle,
  ChevronDown,
  Sparkles,
  Award,
  BookOpenCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { roadmapAPI } from '../services/api';

export default function LearningRoadmap() {
  const { addActivity } = useApp();

  const { data: remoteRoadmap = [], isLoading } = useQuery({
    queryKey: ['roadmap'],
    queryFn: () => roadmapAPI.get().then(r => r.data),
    staleTime: 1000 * 60 * 2,
  });

  const [roadmap, setRoadmap] = useState([]);

  useEffect(() => {
    if (remoteRoadmap && remoteRoadmap.length > 0) {
      setRoadmap(remoteRoadmap);
    }
  }, [remoteRoadmap]);

  const toggleStatus = (monthIndex) => {
    setRoadmap(prev =>
      prev.map((item, idx) => {
        if (idx === monthIndex) {
          const nextStatus =
            item.status === 'completed'
              ? 'in-progress'
              : item.status === 'in-progress'
              ? 'not-started'
              : 'completed';
          addActivity('Toggled Roadmap Month', `Month ${item.month} marked as ${nextStatus}`, 'map');
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-emerald-400" />;
      case 'in-progress': return <Clock className="h-5 w-5 text-amber-400 animate-pulse" />;
      default: return <Circle className="h-5 w-5 text-muted" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return <span className="badge badge-emerald text-[9px]">Completed</span>;
      case 'in-progress': return <span className="badge badge-amber text-[9px]">In Progress</span>;
      default: return <span className="badge badge-indigo text-[9px]">Not Started</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">AI Learning Roadmap</h1>
          <p className="text-sm text-secondary mt-1">
            Personalized 6-month roadmap dynamically updated based on your skill gaps and target profile.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-subtle bg-card p-3 shadow-lg max-w-sm">
          <Sparkles className="h-5 w-5 text-indigo-400 shrink-0" />
          <p className="text-xs text-secondary leading-snug">
            Click on any month's status icon to toggle progress or update completion indexes.
          </p>
        </div>
      </div>

      {/* Roadmap Timeline Layout */}
      {isLoading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card p-6 h-36 animate-pulse bg-secondary/40" />
          ))}
        </div>
      ) : (
        <div className="relative border-l border-subtle pl-6 md:pl-8 ml-4 space-y-8">
          {roadmap.map((month, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              key={month.month || idx}
              className="relative"
            >
              {/* Bullet Point Indicator */}
              <button
                onClick={() => toggleStatus(idx)}
                className="absolute -left-12 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-secondary border border-subtle hover:scale-110 transition-transform shadow z-10"
              >
                {getStatusIcon(month.status)}
              </button>

              {/* Content Container */}
              <div className={`card p-6 ${month.status === 'in-progress' ? 'border-indigo-500/30 bg-indigo-500/5 glow-border' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-subtle mb-4">
                  <div>
                    <span className="text-[10px] text-indigo-400 font-extrabold uppercase tracking-widest">Stage 0{month.month}</span>
                    <h3 className="text-lg font-bold text-primary">{month.title}</h3>
                  </div>
                  <div>{getStatusBadge(month.status)}</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
                  {/* Topics column */}
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle flex flex-col gap-2">
                    <h4 className="font-bold text-primary flex items-center gap-1">
                      <BookOpen className="h-4.5 w-4.5 text-indigo-400" /> Topics
                    </h4>
                    <ul className="flex flex-col gap-1 text-secondary font-medium">
                      {(month.topics || []).map((t, i) => <li key={i}>• {t}</li>)}
                    </ul>
                  </div>

                  {/* Courses column */}
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle flex flex-col gap-2">
                    <h4 className="font-bold text-primary flex items-center gap-1">
                      <BookOpenCheck className="h-4.5 w-4.5 text-cyan-400" /> Courses
                    </h4>
                    <ul className="flex flex-col gap-1 text-secondary font-medium">
                      {(month.courses || []).map((c, i) => <li key={i}>• {c}</li>)}
                    </ul>
                  </div>

                  {/* Practice Tasks column */}
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle flex flex-col gap-2">
                    <h4 className="font-bold text-primary flex items-center gap-1">
                      <Clock className="h-4.5 w-4.5 text-amber-400" /> Practice Tasks
                    </h4>
                    <ul className="flex flex-col gap-1 text-secondary font-medium">
                      {(month.tasks || []).map((t, i) => <li key={i}>• {t}</li>)}
                    </ul>
                  </div>

                  {/* Capstone Projects column */}
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle flex flex-col gap-2">
                    <h4 className="font-bold text-primary flex items-center gap-1">
                      <Award className="h-4.5 w-4.5 text-emerald-400" /> Projects
                    </h4>
                    <ul className="flex flex-col gap-1 text-secondary font-medium">
                      {(month.projects || []).map((p, i) => <li key={i}>• {p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
