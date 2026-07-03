import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  GraduationCap,
  MapPin,
  Calendar,
  DollarSign,
  Search,
  Filter,
  Check
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { internshipsAPI } from '../services/api';

export default function InternshipExplorer() {
  const { addActivity, addNotification } = useApp();

  const [domain, setDomain] = useState('');
  const [remote, setRemote] = useState('');
  const [location, setLocation] = useState('');

  const { data: internships = [], isLoading } = useQuery({
    queryKey: ['internships', domain, remote],
    queryFn: () => internshipsAPI.getAll({
      domain: domain || undefined,
      remote: remote === '' ? undefined : remote === 'true',
    }).then(r => r.data),
    staleTime: 1000 * 60 * 2,
  });

  const filteredInternships = internships.filter((intern) => {
    if (location && !intern.location.toLowerCase().includes(location.toLowerCase())) return false;
    return true;
  });

  const handleApply = (intern) => {
    addNotification('match', `Applied to ${intern.role} internship @ ${intern.company}`);
    addActivity('Applied to Internship', `${intern.role} @ ${intern.company}`, 'graduation-cap');
    alert(`Application submitted to ${intern.company} for the ${intern.role} role!`);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Internship Explorer</h1>
        <p className="text-sm text-secondary mt-1">
          Find student/entry-level internships tailored to your profile. Filter by style, stipend, and matching indexes.
        </p>
      </div>

      {/* Filters bar */}
      <div className="card p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end bg-secondary/40">
        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Filter Domain</label>
          <select
            value={domain}
            onChange={e => setDomain(e.target.value)}
            className="input-field"
          >
            <option value="">All Domains</option>
            <option value="Software">Software Engineering</option>
            <option value="Cloud">Cloud Infrastructure</option>
            <option value="Fintech">FinTech & Payments</option>
            <option value="Productivity">Productivity Tech</option>
            <option value="AI_ML">Artificial Intelligence & ML</option>
            <option value="Data_Science">Data Science & Analytics</option>
            <option value="Product_Management">Product Management</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="UI_UX">Product Design (UI/UX)</option>
            <option value="Marketing">Marketing & Growth</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">Work Style</label>
          <select
            value={remote}
            onChange={e => setRemote(e.target.value)}
            className="input-field"
          >
            <option value="">All Styles</option>
            <option value="true">Remote only</option>
            <option value="false">Onsite/Hybrid</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-secondary uppercase tracking-wider mb-1.5">City Search</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
            <input
              type="text"
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="e.g. Bangalore, Remote"
              className="input-field pl-9"
            />
          </div>
        </div>
      </div>

      {/* Internships grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="card p-6 h-56 animate-pulse bg-secondary/40" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInternships.length === 0 ? (
            <div className="card p-12 text-center col-span-full border-dashed border-2 border-subtle">
              <p className="text-secondary">No internships matching current filters found.</p>
            </div>
          ) : (
            filteredInternships.map((intern) => (
              <motion.div
                layoutId={`intern-card-${intern.id}`}
                key={intern.id}
                className="card p-6 flex flex-col justify-between gap-5 relative hover:-translate-y-1 transition-all duration-300"
              >
                {/* Match Score Badge */}
                <div className="absolute top-6 right-6">
                  <span className={`badge ${intern.match_score >= 85 ? 'badge-emerald' : 'badge-indigo'} text-xs font-bold px-2 py-1`}>
                    {intern.match_score}% Match
                  </span>
                </div>

                {/* Company Header */}
                <div className="flex gap-4">
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-md shrink-0"
                    style={{ backgroundColor: intern.logo_color || '#6366f1' }}
                  >
                    {intern.logo}
                  </div>
                  <div className="min-w-0 pr-12">
                    <h3 className="font-extrabold text-base text-primary truncate leading-tight">{intern.role}</h3>
                    <span className="text-xs text-secondary mt-0.5 block">{intern.company}</span>
                  </div>
                </div>

                {/* Key details */}
                <div className="flex flex-col gap-2 text-xs text-secondary border-t border-subtle pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Stipend Details</span>
                    <span className="font-bold text-emerald-400">{intern.stipend}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Duration Period</span>
                    <span className="font-bold text-primary flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {intern.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted">Location / Style</span>
                    <span className="font-bold text-secondary flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {intern.location}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(intern.tags || []).map((t, idx) => (
                    <span key={idx} className="badge badge-indigo text-[9px]">{t}</span>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleApply(intern)}
                  className="btn-primary w-full justify-center py-2.5 text-xs shadow-md mt-2"
                >
                  Apply Internship
                </button>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
