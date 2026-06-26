import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  ArrowRight,
  TrendingUp,
  X,
  Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { jobs } from '../data/mockData';

export default function JobMatching() {
  const { addActivity, addNotification } = useApp();
  const [selectedJob, setSelectedJob] = useState(null);

  // Filters State
  const [roleFilter, setRoleFilter] = useState('');
  const [locFilter, setLocFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [matchFilter, setMatchFilter] = useState(0);

  const filteredJobs = jobs.filter((job) => {
    if (roleFilter && !job.role.toLowerCase().includes(roleFilter.toLowerCase())) return false;
    if (locFilter && !job.location.toLowerCase().includes(locFilter.toLowerCase())) return false;
    if (typeFilter && job.remote !== typeFilter) return false;
    if (matchFilter && job.match < matchFilter) return false;
    return true;
  });

  const handleApply = (job) => {
    addNotification('match', `Applied successfully to ${job.role} @ ${job.company}`);
    addActivity('Applied to job', `${job.role} @ ${job.company}`, 'briefcase');
    setSelectedJob(null);
    alert(`Application submitted to ${job.company} for ${job.role}!`);
  };

  return (
    <div className="space-y-8 relative">
      {/* Header Panel */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Job Matching Hub</h1>
        <p className="text-sm text-secondary mt-1">
          Explore roles dynamically matched to your skill profile. See missing skills and apply with one click.
        </p>
      </div>

      {/* Filters bar */}
      <div className="card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end bg-secondary/40">
        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Role Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <input
              type="text"
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              placeholder="e.g. Frontend, Engineer"
              className="input-field pl-9"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <input
              type="text"
              value={locFilter}
              onChange={e => setLocFilter(e.target.value)}
              placeholder="e.g. Bangalore, Remote"
              className="input-field pl-9"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Work Style</label>
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="input-field"
          >
            <option value="">All Styles</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Onsite</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Minimum Match Score</label>
          <select
            value={matchFilter}
            onChange={e => setMatchFilter(Number(e.target.value))}
            className="input-field"
          >
            <option value={0}>Any Match %</option>
            <option value={85}>85% + Match</option>
            <option value={80}>80% + Match</option>
            <option value={70}>70% + Match</option>
          </select>
        </div>
      </div>

      {/* Jobs grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.length === 0 ? (
          <div className="card p-12 text-center col-span-full border-dashed border-2 border-subtle">
            <p className="text-secondary">No job matching filters found.</p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <motion.div
              layoutId={`job-card-${job.id}`}
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className="card p-6 flex flex-col justify-between gap-5 cursor-pointer relative hover:-translate-y-1 transition-all duration-300"
            >
              {/* Match Badge */}
              <div className="absolute top-6 right-6">
                <span className={`badge ${job.match >= 85 ? 'badge-emerald' : 'badge-indigo'} text-xs px-2.5 py-1`}>
                  {job.match}% Match
                </span>
              </div>

              {/* Company Info */}
              <div className="flex gap-4">
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-md shrink-0"
                  style={{ backgroundColor: job.logoColor || '#6366f1' }}
                >
                  {job.logo}
                </div>
                <div className="min-w-0 pr-12">
                  <h3 className="font-bold text-base text-primary truncate">{job.role}</h3>
                  <span className="text-xs text-secondary mt-0.5 block">{job.company}</span>
                </div>
              </div>

              {/* Key details */}
              <div className="flex flex-col gap-1.5 text-xs text-secondary">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-muted" />
                  <span>{job.location} • {job.remote}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-muted" />
                  <span>{job.experience} exp • {job.salary}</span>
                </div>
              </div>

              {/* Strengths & Missing Info */}
              <div className="space-y-2 pt-2 border-t border-subtle">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-muted uppercase font-bold w-12">Strengths</span>
                  <div className="flex flex-wrap gap-1">
                    {job.strengths.slice(0, 2).map((s, idx) => (
                      <span key={idx} className="badge badge-indigo text-[9px]">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-muted uppercase font-bold w-12">Missing</span>
                  <div className="flex flex-wrap gap-1">
                    {job.missingSkills.slice(0, 2).map((m, idx) => (
                      <span key={idx} className="badge badge-rose text-[9px]">{m}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Button */}
              <div className="flex items-center justify-between text-xs text-indigo-400 font-bold group pt-1">
                <span>View Gaps & Job Details</span>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Details Side Drawer Overlay */}
      <AnimatePresence>
        {selectedJob && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJob(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-card border-l border-subtle p-6 md:p-8 z-50 shadow-2xl overflow-y-auto scrollbar-thin flex flex-col gap-6"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setSelectedJob(null)}
                  className="p-1 rounded-lg hover:bg-secondary text-secondary hover:text-primary transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <span className={`badge ${selectedJob.match >= 85 ? 'badge-emerald' : 'badge-indigo'} text-sm px-3 py-1.5`}>
                  {selectedJob.match}% Match
                </span>
              </div>

              {/* Company Banner */}
              <div className="flex gap-5 pb-6 border-b border-subtle">
                <div
                  className="h-16 w-16 rounded-2xl flex items-center justify-center font-black text-white text-2xl shadow-lg"
                  style={{ backgroundColor: selectedJob.logoColor }}
                >
                  {selectedJob.logo}
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-primary leading-tight">{selectedJob.role}</h2>
                  <p className="text-sm text-indigo-400 font-semibold mt-1">{selectedJob.company}</p>
                  <span className="text-xs text-muted block mt-1">{selectedJob.location} • {selectedJob.remote}</span>
                </div>
              </div>

              {/* Match Visual Meter */}
              <div className="space-y-2 p-4 rounded-2xl bg-secondary/50 border border-subtle">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-primary">Matching Matrix</span>
                  <span className="text-emerald-400 font-bold">{selectedJob.match}% Match</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${selectedJob.match}%` }}></div>
                </div>
                <p className="text-[10px] text-secondary leading-snug">
                  Your skill profile matches <span className="font-bold text-primary">{selectedJob.strengths.length}</span> key tech stack elements. Boost your score by learning <span className="font-bold text-indigo-400">{selectedJob.missingSkills[0]}</span>.
                </p>
              </div>

              {/* Job Description */}
              <div>
                <h4 className="text-xs font-bold text-secondary mb-2 uppercase tracking-wider">Job Description</h4>
                <p className="text-xs text-secondary leading-relaxed bg-secondary/10 p-3 rounded-xl border border-subtle">
                  {selectedJob.description}
                </p>
              </div>

              {/* Key Gaps / Strengths Split */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
                  <h5 className="font-bold text-xs text-indigo-400 mb-2 flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" /> Strengths
                  </h5>
                  <ul className="flex flex-col gap-1.5 text-[11px] text-secondary font-medium">
                    {selectedJob.strengths.map((str, i) => (
                      <li key={i}>• {str}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10">
                  <h5 className="font-bold text-xs text-rose-400 mb-2 flex items-center gap-1">
                    <XCircle className="h-3.5 w-3.5" /> Skill Gaps
                  </h5>
                  <ul className="flex flex-col gap-1.5 text-[11px] text-secondary font-medium">
                    {selectedJob.missingSkills.map((gap, i) => (
                      <li key={i} className="text-rose-300">• {gap}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-xs font-bold text-secondary mb-2.5 uppercase tracking-wider">Key Responsibilities</h4>
                <ul className="flex flex-col gap-2 text-xs text-secondary list-disc pl-4">
                  {selectedJob.responsibilities.map((resp, i) => (
                    <li key={i} className="leading-relaxed">{resp}</li>
                  ))}
                </ul>
              </div>

              {/* Apply Action */}
              <button
                onClick={() => handleApply(selectedJob)}
                className="btn-primary w-full justify-center py-3.5 text-sm mt-auto shadow-xl"
              >
                Apply to Position
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
