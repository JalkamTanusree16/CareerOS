import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Save,
  CheckCircle,
  FileText,
  Sun,
  Moon,
  Trash2,
  ListPlus,
  RefreshCw,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { usersAPI, candidatesAPI } from '../services/api';

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ProfileSettings() {
  const { user, candidate, updateUserProfile, updateCandidateProfile, addActivity, addNotification } = useApp();
  const { theme, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState('profile');

  // ----------------------------------------------------
  // PROFILE STATE
  // ----------------------------------------------------
  const [name, setName] = useState(user.name || '');
  const [title, setTitle] = useState(user.headline || user.title || '');
  const [skills, setSkills] = useState((user.skills || []).join(', '));
  const [degree, setDegree] = useState(user.degree || (user.education && user.education.degree) || '');
  const [college, setCollege] = useState(user.college || (user.education && user.education.college) || '');
  const [cgpa, setCgpa] = useState(user.cgpa || (user.education && user.education.cgpa) || '');
  const [certifications, setCertifications] = useState((user.certifications || []).join(', '));
  const [goals, setGoals] = useState('Become a tech lead in 2 years, expand cloud architecture scope.');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    const parsedSkills = skills.split(',').map(s => s.trim()).filter(Boolean);
    const parsedCerts = certifications.split(',').map(c => c.trim()).filter(Boolean);

    setSaving(true);
    try {
      // 1. Update user model (name)
      await usersAPI.update(user.id, { name });
      updateUserProfile({ name });

      // 2. Update candidate model if exists
      const candidateId = candidate?.id || user.id; // fallback if candidate flattened
      if (candidateId) {
        await candidatesAPI.update(candidateId, {
          name,
          headline: title,
          skills: parsedSkills,
          degree,
          college,
          cgpa: parseFloat(cgpa) || 0.0,
          certifications: parsedCerts
        });
        updateCandidateProfile({
          name,
          headline: title,
          skills: parsedSkills,
          degree,
          college,
          cgpa: parseFloat(cgpa) || 0.0,
          certifications: parsedCerts,
          education: { degree, college, cgpa: parseFloat(cgpa) || 0.0 }
        });
      }

      addNotification('insight', 'Profile configuration settings updated successfully');
      addActivity('Updated Settings', 'Polished skills and academic fields', 'user');
      alert('Settings successfully updated!');
    } catch (err) {
      alert('Failed to save settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // ----------------------------------------------------
  // LINKEDIN OPTIMIZER STATE
  // ----------------------------------------------------
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [optimizing, setOptimizing] = useState(false);
  const [optStep, setOptStep] = useState(0); // 0: ready, 1: fetching, 2: keywords, 3: completed
  const [optimizerResult, setOptimizerResult] = useState(null);

  const handleOptimize = (e) => {
    e.preventDefault();
    if (!linkedinUrl.includes('linkedin.com')) {
      alert('Please enter a valid LinkedIn URL (e.g. linkedin.com/in/username)');
      return;
    }

    setOptimizing(true);
    setOptStep(1);
    setOptimizerResult(null);

    // Simulated progress steps
    setTimeout(() => {
      setOptStep(2);
      setTimeout(() => {
        setOptStep(3);
        setTimeout(() => {
          setOptimizerResult({
            grade: 'B+',
            headlineTip: 'Current headline "Full Stack Developer" is too generic. Change to "Senior Full Stack Engineer | React & Node.js Specialist | AWS Cloud Practitioner".',
            summaryTip: 'Add measurable results to your About section. For example, mention specific optimization percentages or team sizes you led.',
            expTip: 'Ensure bullet points under each experience use strong action verbs (e.g. Led, Architected, Refactored) instead of passive descriptions (e.g. Responsible for...).'
          });
          addNotification('insight', 'LinkedIn profile optimized! Suggested headline adjustments loaded.');
          addActivity('Optimized LinkedIn', linkedinUrl, 'user');
          setOptimizing(false);
          setOptStep(0);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Profile Settings</h1>
        <p className="text-sm text-secondary mt-1">
          Customize your academic metrics, skills configurations, display theme settings, and goal priorities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Tabs Navigation */}
        <div className="card p-4 lg:col-span-3 h-fit flex flex-col gap-1 bg-secondary/20">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition-all ${
              activeTab === 'profile'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-secondary hover:text-primary hover:bg-card-hover'
            }`}
          >
            <User className="h-4 w-4" /> User Profile & Skills
          </button>
          <button
            onClick={() => setActiveTab('linkedin')}
            className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition-all ${
              activeTab === 'linkedin'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-secondary hover:text-primary hover:bg-card-hover'
            }`}
          >
            <LinkedinIcon className="h-4 w-4" /> LinkedIn Optimizer
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition-all ${
              activeTab === 'theme'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-secondary hover:text-primary hover:bg-card-hover'
            }`}
          >
            <Sun className="h-4 w-4" /> Theme Configurations
          </button>
        </div>

        {/* Right Side: Content Area */}
        <div className="lg:col-span-9">
          
          {/* PROFILE EDIT FORM */}
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 flex flex-col gap-6"
            >
              <h3 className="font-bold text-sm text-primary">Customize Parameters</h3>

              <form onSubmit={handleSave} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-secondary font-semibold mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="input-field text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-secondary font-semibold mb-1.5">Job Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      className="input-field text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-secondary font-semibold mb-1.5">Technical Skills (comma separated)</label>
                  <input
                    type="text"
                    value={skills}
                    onChange={e => setSkills(e.target.value)}
                    className="input-field text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-secondary font-semibold mb-1.5">Degree</label>
                    <input
                      type="text"
                      value={degree}
                      onChange={e => setDegree(e.target.value)}
                      className="input-field text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-secondary font-semibold mb-1.5">University/College</label>
                    <input
                      type="text"
                      value={college}
                      onChange={e => setCollege(e.target.value)}
                      className="input-field text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-secondary font-semibold mb-1.5">CGPA</label>
                    <input
                      type="text"
                      value={cgpa}
                      onChange={e => setCgpa(e.target.value)}
                      className="input-field text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-secondary font-semibold mb-1.5">Certifications (comma separated)</label>
                  <input
                    type="text"
                    value={certifications}
                    onChange={e => setCertifications(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>

                <div>
                  <label className="block text-secondary font-semibold mb-1.5">Career Goals</label>
                  <textarea
                    value={goals}
                    onChange={e => setGoals(e.target.value)}
                    rows={3}
                    className="input-field text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center gap-1.5 px-6 py-2.5 font-bold shadow-md self-end disabled:opacity-60"
                >
                  <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Profile Configurations'}
                </button>
              </form>
            </motion.div>
          )}

          {/* LINKEDIN OPTIMIZER */}
          {activeTab === 'linkedin' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 flex flex-col gap-6"
            >
              <div>
                <h3 className="font-extrabold text-sm text-primary">LinkedIn Profile Optimizer</h3>
                <p className="text-xs text-secondary mt-1">
                  Optimize your public LinkedIn presence. Improve keyword visibility and recruiter search rankings.
                </p>
              </div>

              <form onSubmit={handleOptimize} className="space-y-4 text-xs">
                <div>
                  <label className="block text-secondary font-semibold mb-1.5">LinkedIn Profile URL</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={linkedinUrl}
                      onChange={e => setLinkedinUrl(e.target.value)}
                      placeholder="e.g. https://www.linkedin.com/in/alex-johnson"
                      className="flex-1 input-field"
                      required
                    />
                    <button
                      type="submit"
                      disabled={optimizing}
                      className="btn-primary px-5 py-2.5 font-bold"
                    >
                      {optimizing ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" /> Crawling...
                        </>
                      ) : (
                        <span>Optimize Profile</span>
                      )}
                    </button>
                  </div>
                </div>
              </form>

              {/* Crawl progress steps */}
              {optimizing && (
                <div className="p-4 rounded-xl bg-secondary/50 border border-subtle space-y-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${optStep >= 1 ? 'bg-emerald-500' : 'bg-muted'}`} />
                    <span className={optStep === 1 ? 'font-bold text-primary animate-pulse' : 'text-secondary'}>
                      Fetching public profile header metadata...
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${optStep >= 2 ? 'bg-emerald-500' : 'bg-muted'}`} />
                    <span className={optStep === 2 ? 'font-bold text-primary animate-pulse' : 'text-secondary'}>
                      Running keyword density scan against target roles...
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${optStep >= 3 ? 'bg-emerald-500' : 'bg-muted'}`} />
                    <span className={optStep === 3 ? 'font-bold text-primary animate-pulse' : 'text-secondary'}>
                      Compiling optimization score suggestions...
                    </span>
                  </div>
                </div>
              )}

              {/* Optimization report card */}
              {optimizerResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-5"
                >
                  <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between">
                    <div>
                      <h4 className="font-extrabold text-sm text-primary">Recruiter Strength Score</h4>
                      <span className="text-[10px] text-secondary">Evaluated based on skill match factors</span>
                    </div>
                    <span className="badge badge-indigo text-lg font-black px-3 py-1">{optimizerResult.grade}</span>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-secondary uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="h-4 w-4 text-indigo-400" /> Key Optimization suggestions
                    </h4>
                    
                    <div className="flex gap-3 p-3.5 rounded-xl bg-secondary/50 border border-subtle text-xs items-start">
                      <span className="badge badge-indigo text-[9px] uppercase tracking-wider shrink-0 mt-0.5">Headline</span>
                      <p className="text-secondary leading-snug">{optimizerResult.headlineTip}</p>
                    </div>

                    <div className="flex gap-3 p-3.5 rounded-xl bg-secondary/50 border border-subtle text-xs items-start">
                      <span className="badge badge-cyan text-[9px] uppercase tracking-wider shrink-0 mt-0.5">About</span>
                      <p className="text-secondary leading-snug">{optimizerResult.summaryTip}</p>
                    </div>

                    <div className="flex gap-3 p-3.5 rounded-xl bg-secondary/50 border border-subtle text-xs items-start">
                      <span className="badge badge-rose text-[9px] uppercase tracking-wider shrink-0 mt-0.5">Experience</span>
                      <p className="text-secondary leading-snug">{optimizerResult.expTip}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* THEME CONFIGURATION */}
          {activeTab === 'theme' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 flex flex-col gap-5 text-xs"
            >
              <h3 className="font-bold text-sm text-primary">Theme Configurations</h3>
              <p className="text-secondary leading-relaxed">
                Toggles between dark space mode and crisp light system mode overlays.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                  className={`flex-1 p-6 rounded-2xl border text-center flex flex-col items-center gap-3 transition-all ${
                    theme === 'dark'
                      ? 'bg-indigo-500/5 border-indigo-500/50 glow-border font-bold text-indigo-400'
                      : 'bg-secondary/40 border-subtle hover:border-indigo-500/20 text-secondary'
                  }`}
                >
                  <Moon className="h-6 w-6 text-indigo-400" />
                  <div>
                    <span className="block font-bold">Dark Space Mode</span>
                    <span className="text-[10px] text-muted mt-0.5 block">Harmonious glow elements</span>
                  </div>
                </button>

                <button
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`flex-1 p-6 rounded-2xl border text-center flex flex-col items-center gap-3 transition-all ${
                    theme === 'light'
                      ? 'bg-indigo-500/5 border-indigo-500/50 glow-border font-bold text-indigo-400'
                      : 'bg-secondary/40 border-subtle hover:border-indigo-500/20 text-secondary'
                  }`}
                >
                  <Sun className="h-6 w-6 text-amber-500" />
                  <div>
                    <span className="block font-bold">Light Clean Mode</span>
                    <span className="text-[10px] text-muted mt-0.5 block">Crisp workspace contrast</span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </div>
  );
}
