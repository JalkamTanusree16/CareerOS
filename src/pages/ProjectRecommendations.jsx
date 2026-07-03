import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Code,
  Clock,
  Sparkles,
  TrendingUp,
  Award,
  ChevronRight,
  Terminal,
  ExternalLink,
  X
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { projectsAPI } from '../services/api';

export default function ProjectRecommendations() {
  const { addActivity } = useApp();
  const [level, setLevel] = useState('intermediate');
  const [selectedProject, setSelectedProject] = useState(null);

  const { data: projectGroups = { beginner: [], intermediate: [], advanced: [] }, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => projectsAPI.getAll().then(r => r.data),
    staleTime: 1000 * 60 * 2,
  });

  const activeProjects = projectGroups[level] || [];

  const handleOpenBlueprint = (proj) => {
    setSelectedProject(proj);
    addActivity('Opened Project Blueprint', proj.title, 'code');
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Project Recommendations</h1>
          <p className="text-sm text-secondary mt-1">
            Build developer projects engineered to maximize your resume value, targeted to your level.
          </p>
        </div>
        
        {/* Level Selector tabs */}
        <div className="flex gap-1.5 p-1 rounded-2xl border border-subtle bg-secondary/50 max-w-sm h-11 items-center shrink-0">
          {['beginner', 'intermediate', 'advanced'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevel(lvl)}
              className={`flex-1 rounded-xl px-4 py-1.5 text-xs font-bold capitalize transition-all ${
                level === lvl
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="card p-6 h-56 animate-pulse bg-secondary/40" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeProjects.map((proj) => (
            <motion.div
              layoutId={`proj-card-${proj.id}`}
              key={proj.id}
              onClick={() => handleOpenBlueprint(proj)}
              className="card p-6 flex flex-col justify-between gap-5 cursor-pointer hover:-translate-y-1 transition-all duration-300 relative"
            >
              {/* Impact score badge */}
              <div className="absolute top-6 right-6">
                <span className={`badge ${proj.impact >= 90 ? 'badge-emerald' : 'badge-indigo'} text-xs font-bold px-2 py-1`}>
                  Impact: {proj.impact}%
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit">
                  <Code className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-primary leading-tight pr-24">{proj.title}</h3>
                  <span className="text-[10px] text-muted font-bold uppercase tracking-wider block mt-1">
                    Difficulty: {proj.difficulty}
                  </span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  {proj.description || 'Build an industry-grade application covering client interfaces, databases, and microservices architectures.'}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-subtle text-xs">
                <div className="flex justify-between">
                  <span className="text-muted">Tech Stack</span>
                  <div className="flex gap-1.5 font-semibold text-primary">
                    {(proj.stack || []).slice(0, 3).map((s, idx) => (
                      <span key={idx} className="badge badge-indigo text-[9px]">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Estimated Duration</span>
                  <span className="font-bold text-secondary flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {proj.duration}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-indigo-400 font-bold mt-1 group">
                <span>View Blueprint Details</span>
                <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Blueprint Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl bg-card border border-subtle rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 max-h-[85vh] overflow-y-auto scrollbar-thin"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="badge badge-indigo text-[10px] uppercase font-bold tracking-wider mb-2">
                      {selectedProject.difficulty} Blueprint
                    </span>
                    <h2 className="text-xl font-extrabold text-primary leading-tight">{selectedProject.title}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1 rounded-lg hover:bg-secondary text-secondary hover:text-primary transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Score and Stats */}
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
                    <span className="text-[10px] text-muted block font-semibold mb-0.5">Resume Impact</span>
                    <span className="font-extrabold text-emerald-400 text-sm">{selectedProject.impact}% Match</span>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
                    <span className="text-[10px] text-muted block font-semibold mb-0.5">Duration</span>
                    <span className="font-extrabold text-primary text-sm">{selectedProject.duration}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
                    <span className="text-[10px] text-muted block font-semibold mb-0.5">Difficulty</span>
                    <span className="font-extrabold text-purple-400 text-sm capitalize">{selectedProject.difficulty}</span>
                  </div>
                </div>

                {/* Skills gained */}
                <div>
                  <h4 className="text-xs font-bold text-secondary mb-2.5 uppercase tracking-wider">Skills Gained</h4>
                  <div className="flex flex-wrap gap-2">
                    {(selectedProject.skills || []).map((s, idx) => (
                      <span key={idx} className="badge badge-cyan text-xs">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Step Blueprint */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-secondary uppercase tracking-wider">Implementation Blueprint</h4>
                  <div className="flex flex-col gap-3">
                    <div className="p-3.5 rounded-xl bg-secondary border border-subtle flex gap-3 text-xs">
                      <span className="h-5 w-5 rounded-full bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center font-bold text-indigo-400 shrink-0">1</span>
                      <div>
                        <h5 className="font-bold text-primary">Setup Workspace & Config</h5>
                        <p className="text-secondary mt-1">Configure development tools, install required packages, and setup container configurations.</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-secondary border border-subtle flex gap-3 text-xs">
                      <span className="h-5 w-5 rounded-full bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center font-bold text-indigo-400 shrink-0">2</span>
                      <div>
                        <h5 className="font-bold text-primary">Core Business Logics</h5>
                        <p className="text-secondary mt-1">Implement data storage schemas, secure authentication mechanisms, and REST endpoints.</p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-secondary border border-subtle flex gap-3 text-xs">
                      <span className="h-5 w-5 rounded-full bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center font-bold text-indigo-400 shrink-0">3</span>
                      <div>
                        <h5 className="font-bold text-primary">Deploy to Cloud Environment</h5>
                        <p className="text-secondary mt-1">Configure automated GitHub Actions and deploy application containers to AWS/Vercel platforms.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Git Clone section */}
                <div className="p-4 rounded-xl bg-secondary border border-subtle flex flex-col gap-2">
                  <span className="text-[10px] text-muted font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" /> Quickstart Command
                  </span>
                  <div className="flex items-center justify-between bg-primary p-2.5 rounded-lg border border-subtle font-mono text-[11px] text-indigo-400">
                    <span>npx create-career-blueprint --proj={selectedProject.title.toLowerCase().replace(/ /g, '-')}</span>
                    <button
                      onClick={() => alert('Command copied to clipboard!')}
                      className="text-muted hover:text-primary transition-colors text-[10px] font-bold"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-4 mt-2">
                  <button
                    onClick={() => {
                      alert('Blueprint added to active roadmap!');
                      setSelectedProject(null);
                    }}
                    className="btn-primary flex-1 justify-center py-3 text-xs"
                  >
                    Add to Learning Roadmap
                  </button>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="btn-secondary flex-1 justify-center py-3 text-xs"
                  >
                    Cancel
                  </button>
                </div>

              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
