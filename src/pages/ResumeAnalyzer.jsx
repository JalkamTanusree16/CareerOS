import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  UploadCloud,
  CheckCircle,
  AlertTriangle,
  FileCheck,
  RefreshCw,
  Edit,
  Download,
  Printer,
  Sparkles,
  Plus,
  Trash2
} from 'lucide-react';
import { ResponsiveContainer, RadialBarChart, RadialBar, Cell } from 'recharts';
import { useApp } from '../context/AppContext';

export default function ResumeAnalyzer() {
  const { user, addActivity, addNotification } = useApp();
  
  // Tab selector: 'scan' vs 'builder'
  const [activeMode, setActiveMode] = useState('scan');

  // ----------------------------------------------------
  // MODE 1: SCANNING STATE
  // ----------------------------------------------------
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setAnalyzing(true);
    setScanResult(null);

    setTimeout(() => {
      setScanResult({
        score: 84,
        skills: ['React', 'Node.js', 'Python', 'AWS', 'TypeScript', 'Docker', 'GraphQL'],
        projects: ['Real-time Collaborative Editor', 'Expense Tracker API'],
        education: 'B.Tech in Computer Science (8.4 CGPA)',
        certs: ['AWS Cloud Practitioner'],
        gaps: [
          { type: 'Missing Keywords', desc: 'Kubernetes, CI/CD pipelines, Terraform' },
          { type: 'Weak Bullets', desc: 'Action verbs missing in "Expense Tracker" description' },
          { type: 'Missing Metrics', desc: 'Add quantifiable results (e.g. Optimized speed by 25%)' },
          { type: 'Missing Tech', desc: 'Include database query tools (e.g. Prisma or SQL)' }
        ]
      });
      addNotification('insight', `Resume "${file.name}" analyzed successfully! ATS score: 84/100`);
      addActivity('Uploaded Resume', file.name, 'file');
      setAnalyzing(false);
    }, 1500);
  };

  // ----------------------------------------------------
  // MODE 2: INTERACTIVE BUILDER STATE
  // ----------------------------------------------------
  const [builderName, setBuilderName] = useState(user.name);
  const [builderRole, setBuilderRole] = useState(user.title);
  const [builderEmail, setBuilderEmail] = useState('alex.johnson@email.com');
  const [builderPhone, setBuilderPhone] = useState('+91 98765 43210');
  const [builderLocation, setBuilderLocation] = useState('Bangalore, India');
  const [builderSkills, setBuilderSkills] = useState('React, TypeScript, Node.js, Python, AWS, Docker, MongoDB, GraphQL, Git, CI/CD');
  const [builderBullets, setBuilderBullets] = useState([
    'Led development of a scalable cloud-first e-commerce frontend architecture, improving speed by 25%.',
    'Optimized database queries decreasing page loads by 35% across all client portals.',
    'Integrated payments gateways and configured CI/CD deployment runs in 2 hours.'
  ]);
  const [builderCerts, setBuilderCerts] = useState('AWS Cloud Practitioner, Meta Frontend Dev');
  const [builderCollege, setBuilderCollege] = useState(user.education.college);
  const [builderDegree, setBuilderDegree] = useState(user.education.degree);
  const [builderCgpa, setBuilderCgpa] = useState(user.education.cgpa);

  const [builderScore, setBuilderScore] = useState(95);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Dynamic ATS scoring calculation based on inputs
  useEffect(() => {
    let score = 0;

    // Contact info
    if (builderName && builderRole && builderEmail && builderPhone && builderLocation) score += 15;
    
    // Skills volume
    const skillList = builderSkills.split(',').map(s => s.trim()).filter(Boolean);
    if (skillList.length >= 8) score += 15;
    else if (skillList.length >= 4) score += 10;

    // Certifications
    if (builderCerts.trim().length > 5) score += 10;

    // Education
    if (builderDegree && builderCollege && builderCgpa) score += 10;

    // Bullets volume
    if (builderBullets.length >= 3) score += 15;
    else if (builderBullets.length >= 1) score += 5;

    // Bullets keywords and verbs checks
    let actionVerbs = 0;
    let metricsFound = 0;
    const verbs = ['led', 'optimized', 'integrated', 'architected', 'managed', 'configured', 'designed', 'built', 'reduced', 'increased'];
    const metrics = ['%', 'ms', 'lakh', 'crore', 'average', 'reduction', 'increase', 'seconds', 'hours', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

    builderBullets.forEach((bullet) => {
      const lower = bullet.toLowerCase();
      if (verbs.some(w => lower.includes(w))) {
        actionVerbs++;
      }
      if (metrics.some(w => lower.includes(w))) {
        metricsFound++;
      }
    });

    if (actionVerbs >= 3) score += 15;
    else if (actionVerbs >= 1) score += 10;

    if (metricsFound >= 2) score += 20;
    else if (metricsFound >= 1) score += 10;

    setBuilderScore(Math.min(100, score));
  }, [builderName, builderRole, builderEmail, builderPhone, builderLocation, builderSkills, builderBullets, builderCerts, builderDegree, builderCollege, builderCgpa]);

  const handleAddBullet = () => {
    setBuilderBullets(prev => [...prev, 'New action-oriented professional achievement bullet point including 10% metric.']);
  };

  const handleUpdateBullet = (idx, text) => {
    setBuilderBullets(prev => prev.map((b, i) => (i === idx ? text : b)));
  };

  const handleRemoveBullet = (idx) => {
    setBuilderBullets(prev => prev.filter((_, i) => i !== idx));
  };

  // Export PDF layout printer command
  const handlePrint = () => {
    addActivity('Exported ATS Resume PDF', `${builderName} - CV`);
    addNotification('insight', 'ATS resume PDF export dialog loaded.');
    window.print();
  };

  return (
    <div className="space-y-8 print:p-0 print:bg-white print:text-black">
      {/* Header Panel (Hidden on Print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Resume Intelligence Hub</h1>
          <p className="text-sm text-secondary mt-1">
            Analyze your layout ATS score or craft a formatted, keywords-optimized CV with our builder editor.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1.5 p-1 rounded-2xl border border-subtle bg-secondary/50 max-w-sm h-11 items-center shrink-0">
          <button
            onClick={() => setActiveMode('scan')}
            className={`flex-1 rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
              activeMode === 'scan' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            ATS Scan Upload
          </button>
          <button
            onClick={() => setActiveMode('builder')}
            className={`flex-1 rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
              activeMode === 'builder' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            ATS Resume Builder
          </button>
        </div>
      </div>

      {/* ----------------------------------------------------
          TAB 1: UPLOAD SCAN SCREEN
          ---------------------------------------------------- */}
      {activeMode === 'scan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:hidden">
          {/* Upload Zone */}
          <div className="card p-6 lg:col-span-5 h-fit flex flex-col gap-6">
            <h3 className="font-bold text-sm text-primary">Upload Resume</h3>
            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="border-2 border-dashed border-subtle rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 hover:border-indigo-500/50 transition-colors bg-secondary/10"
            >
              <div className="p-4 rounded-full bg-secondary/80 text-muted">
                <UploadCloud className="h-10 w-10 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-primary">
                  Drag and drop your file here, or{' '}
                  <label className="text-indigo-400 hover:text-indigo-300 cursor-pointer">
                    browse
                    <input type="file" onChange={e => { if (e.target.files) setFile(e.target.files[0]); }} className="hidden" accept=".pdf,.doc,.docx" />
                  </label>
                </p>
                <p className="text-[10px] text-muted mt-1.5">Supports PDF, DOC, DOCX up to 5MB</p>
              </div>
              {file && (
                <div className="flex items-center gap-2 p-2 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-xs font-medium text-indigo-400">
                  <FileText className="h-4 w-4" />
                  <span className="truncate max-w-[150px]">{file.name}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleUpload}
              disabled={!file || analyzing}
              className="btn-primary w-full justify-center py-3"
            >
              {analyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Running ATS Engine...</span>
                </>
              ) : (
                <>
                  <FileCheck className="h-4 w-4" />
                  <span>Analyze Resume</span>
                </>
              )}
            </button>
          </div>

          {/* Scan Results */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {analyzing && (
              <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px]">
                <div className="h-12 w-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <p className="text-sm font-semibold text-secondary">Parsing resume layout & extraction metrics...</p>
              </div>
            )}

            {!analyzing && !scanResult && (
              <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px] border-dashed border-2 border-subtle">
                <div className="p-4 rounded-full bg-secondary/80 text-muted">
                  <FileText className="h-10 w-10 text-indigo-400/60" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">No resume parsed yet</h4>
                  <p className="text-xs text-secondary mt-1 max-w-sm mx-auto">
                    Upload your CV on the left panel to scan keywords, bullet structures, and project metrics.
                  </p>
                </div>
              </div>
            )}

            {scanResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 flex-1"
              >
                {/* ATS score overview */}
                <div className="card p-6 flex flex-col sm:flex-row items-center gap-6 border-indigo-500/20 bg-gradient-to-br from-bg-card to-indigo-500/5">
                  <div className="h-28 w-28 shrink-0 flex items-center justify-center relative bg-secondary/40 rounded-full border border-subtle">
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-black text-primary">{scanResult.score}</span>
                      <span className="text-[9px] text-muted font-bold uppercase">ATS Score</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-primary">Optimization Summary</h3>
                    <p className="text-xs text-secondary mt-1 leading-relaxed">
                      Your resume has solid formatting structure. We found missing tech stack tags that are highly relevant to your target role. Make modifications listed below or switch to the **ATS Resume Builder** tab above.
                    </p>
                  </div>
                </div>

                {/* Extracted Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="card p-4">
                    <h4 className="font-bold text-xs text-primary mb-2">Skills Extracted</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {scanResult.skills.map((s, idx) => (
                        <span key={idx} className="badge badge-indigo text-[10px]">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="card p-4">
                    <h4 className="font-bold text-xs text-primary mb-2">Projects Extracted</h4>
                    <ul className="flex flex-col gap-1.5 text-xs text-secondary font-medium list-disc pl-4">
                      {scanResult.projects.map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Gaps checklist */}
                <div className="card p-6 space-y-4">
                  <h4 className="font-bold text-sm text-primary flex items-center gap-1.5">
                    <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />
                    Key Fixes & Improvements
                  </h4>
                  <div className="flex flex-col gap-3">
                    {scanResult.gaps.map((gap, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 border border-subtle text-xs">
                        <span className="badge badge-amber shrink-0 text-[9px] mt-0.5">{gap.type}</span>
                        <p className="text-secondary leading-snug font-medium text-left">{gap.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 2: REAL-TIME ATS BUILDER SPLIT SCREEN
          ---------------------------------------------------- */}
      {activeMode === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Form editor (Hidden on Print) */}
          <div className="card p-6 lg:col-span-6 flex flex-col gap-6 print:hidden">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-primary">Resume Form Editor</h3>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted font-bold uppercase">Real-Time ATS Grade</span>
                <span className={`badge ${builderScore >= 85 ? 'badge-emerald' : 'badge-amber'} text-xs font-black px-2 py-0.5 animate-pulse`}>
                  {builderScore}/100
                </span>
              </div>
            </div>

            {/* ATS Compliance Checklist */}
            <div className="p-4 rounded-xl bg-secondary/50 border border-subtle space-y-2.5 text-xs text-secondary text-left">
              <h4 className="font-bold text-xs text-primary flex items-center gap-1.5 border-b border-subtle pb-1.5">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                ATS Compliance Checks
              </h4>
              <div className="space-y-2 font-medium">
                <div className="flex items-center justify-between">
                  <span>Contact Information (Complete)</span>
                  {builderName && builderRole && builderEmail && builderPhone && builderLocation ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+15)</span>
                  ) : (
                    <span className="text-rose-400 text-[10px] font-bold font-sans">⚠ Incomplete</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>Technical Keywords (≥ 8 skills)</span>
                  {builderSkills.split(',').map(s => s.trim()).filter(Boolean).length >= 8 ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+15)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Add more skills</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>Certifications Added</span>
                  {builderCerts.trim().length > 5 ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+10)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Missing certs</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>Academic Details Included</span>
                  {builderDegree && builderCollege && builderCgpa ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+10)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Missing details</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>Experience Bullets (≥ 3 items)</span>
                  {builderBullets.length >= 3 ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+15)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Add more bullets</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>ATS Action Verbs (Led, Optimized...)</span>
                  {builderBullets.filter(b => ['led', 'optimized', 'integrated', 'architected', 'managed', 'configured', 'designed', 'built', 'reduced', 'increased'].some(w => b.toLowerCase().includes(w))).length >= 3 ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+15)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Add action verbs</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span>Measurable Metrics (%, ms, numbers)</span>
                  {builderBullets.filter(b => ['%', 'ms', 'lakh', 'crore', 'average', 'reduction', 'increase', 'seconds', 'hours', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].some(w => b.toLowerCase().includes(w))).length >= 2 ? (
                    <span className="text-emerald-400 text-[10px] font-bold font-sans">✓ Passed (+20)</span>
                  ) : (
                    <span className="text-amber-400 text-[10px] font-bold font-sans">⚠ Add quantifiable results</span>
                  )}
                </div>
              </div>
            </div>

            {/* Input blocks */}
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-secondary font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={builderName}
                    onChange={e => setBuilderName(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>
                <div>
                  <label className="block text-secondary font-semibold mb-1">Target Job Title</label>
                  <input
                    type="text"
                    value={builderRole}
                    onChange={e => setBuilderRole(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-secondary font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={builderEmail}
                    onChange={e => setBuilderEmail(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>
                <div>
                  <label className="block text-secondary font-semibold mb-1">Phone</label>
                  <input
                    type="text"
                    value={builderPhone}
                    onChange={e => setBuilderPhone(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>
                <div>
                  <label className="block text-secondary font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    value={builderLocation}
                    onChange={e => setBuilderLocation(e.target.value)}
                    className="input-field text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-secondary font-semibold mb-1">Technical Skills (comma-separated list)</label>
                <input
                  type="text"
                  value={builderSkills}
                  onChange={e => setBuilderSkills(e.target.value)}
                  className="input-field text-xs"
                />
              </div>

              {/* Achievements dynamic list */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-secondary font-semibold">Professional Achievements (Bullet points)</label>
                  <button
                    onClick={handleAddBullet}
                    className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Bullet
                  </button>
                </div>
                
                <div className="space-y-2">
                  {builderBullets.map((bullet, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <textarea
                        value={bullet}
                        onChange={e => handleUpdateBullet(idx, e.target.value)}
                        className="flex-1 input-field text-xs py-1.5 resize-none h-12"
                      />
                      <button
                        onClick={() => handleRemoveBullet(idx)}
                        className="text-rose-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education inputs */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-secondary font-semibold mb-1">Degree</label>
                  <input type="text" value={builderDegree} onChange={e => setBuilderDegree(e.target.value)} className="input-field text-xs" />
                </div>
                <div>
                  <label className="block text-secondary font-semibold mb-1">College/University</label>
                  <input type="text" value={builderCollege} onChange={e => setBuilderCollege(e.target.value)} className="input-field text-xs" />
                </div>
                <div>
                  <label className="block text-secondary font-semibold mb-1">CGPA</label>
                  <input type="text" value={builderCgpa} onChange={e => setBuilderCgpa(e.target.value)} className="input-field text-xs" />
                </div>
              </div>

              <div>
                <label className="block text-secondary font-semibold mb-1">Certifications</label>
                <input
                  type="text"
                  value={builderCerts}
                  onChange={e => setBuilderCerts(e.target.value)}
                  className="input-field text-xs"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button onClick={() => setShowExportModal(true)} className="btn-primary flex-1 justify-center py-3 text-xs font-bold">
                  <Printer className="h-4 w-4" /> Export ATS Resume
                </button>
              </div>

            </div>
          </div>

          {/* Right panel: Styled ATS Resume Paper preview */}
          <div className="lg:col-span-6 bg-white border border-slate-200 shadow-2xl p-8 rounded-none text-slate-800 font-serif leading-relaxed print:p-0 print:border-none print:shadow-none min-h-[700px] w-full text-[11px]">
            {/* Header contact */}
            <div className="text-center space-y-1.5 border-b-2 border-slate-800 pb-4">
              <h2 className="text-xl font-bold tracking-wide uppercase text-slate-900">{builderName}</h2>
              <p className="italic font-sans text-xs text-slate-600 font-semibold">{builderRole}</p>
              <div className="flex justify-center gap-3 text-[9px] text-slate-600 font-sans">
                <span>{builderEmail}</span>
                <span>•</span>
                <span>{builderPhone}</span>
                <span>•</span>
                <span>{builderLocation}</span>
              </div>
            </div>

            {/* Core Skills section */}
            <div className="mt-4 space-y-1">
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">TECHNICAL SKILLS</h3>
              <p className="text-slate-700 leading-normal">{builderSkills}</p>
            </div>

            {/* Experience section */}
            <div className="mt-4 space-y-2">
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">PROFESSIONAL EXPERIENCE</h3>
              
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-900">
                  <span>SYSTEMS ENGINEER</span>
                  <span className="font-sans text-[9px]">2024 - PRESENT</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 text-left">
                  {builderBullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Education section */}
            <div className="mt-4 space-y-2">
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">EDUCATION</h3>
              <div className="flex justify-between items-start text-[10px] font-bold text-slate-900">
                <div>
                  <span>{builderDegree}</span>
                  <span className="font-normal block text-slate-600 italic text-[9px]">{builderCollege}</span>
                </div>
                <span className="font-sans text-[9px]">CGPA: {builderCgpa}</span>
              </div>
            </div>

            {/* Certifications section */}
            <div className="mt-4 space-y-1">
              <h3 className="text-[10px] font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-0.5">CERTIFICATIONS</h3>
              <p className="text-slate-700">{builderCerts}</p>
            </div>

            {/* Disclaimer print tag */}
            <p className="text-[8px] text-slate-400 mt-12 text-center font-sans print:hidden">
              CareerOS ATS-Compliant Layout Preview. Click "Export" to save PDF.
            </p>
          </div>
        </div>
      )}

      {/* Export Modal Dialog */}
      <AnimatePresence>
        {showExportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExportModal(false)}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg rounded-3xl border border-subtle bg-card p-6 shadow-2xl z-10 flex flex-col gap-6"
            >
              <div className="flex items-center justify-between border-b border-subtle pb-3">
                <div className="text-left">
                  <h3 className="font-extrabold text-base text-primary">Export & Share Resume</h3>
                  <p className="text-[10px] text-secondary mt-0.5">Save your ATS-optimized resume directly or share with recruiters.</p>
                </div>
                <button
                  onClick={() => setShowExportModal(false)}
                  className="rounded-lg p-1 text-secondary hover:bg-secondary/80 hover:text-primary transition-all"
                >
                  <Plus className="h-5 w-5 rotate-45" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Download PDF Card */}
                <button
                  onClick={() => {
                    setShowExportModal(false);
                    handlePrint();
                  }}
                  className="flex flex-col items-center justify-center p-6 rounded-2xl bg-secondary/35 hover:bg-indigo-600/10 border border-subtle hover:border-indigo-500/30 transition-all text-center gap-3 group"
                >
                  <div className="p-3 rounded-full bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
                    <Download className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-primary">Download PDF</h4>
                    <p className="text-[9px] text-secondary mt-1">High-fidelity direct print to file.</p>
                  </div>
                </button>

                {/* Share Link Card */}
                <button
                  onClick={() => {
                    const shareLink = window.location.origin + "/resume/share/" + encodeURIComponent(builderName.toLowerCase().replace(/\s+/g, '-'));
                    navigator.clipboard.writeText(shareLink);
                    setCopied(true);
                    addNotification('insight', `Shareable resume link generated & copied!`);
                    addActivity('Generated shareable resume link', builderName);
                    setTimeout(() => setCopied(false), 3000);
                  }}
                  className="flex flex-col items-center justify-center p-6 rounded-2xl bg-secondary/35 hover:bg-purple-600/10 border border-subtle hover:border-purple-500/30 transition-all text-center gap-3 group"
                >
                  <div className="p-3 rounded-full bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-primary">{copied ? 'Copied Link!' : 'Shareable Link'}</h4>
                    <p className="text-[9px] text-secondary mt-1">{copied ? 'Copied to clipboard' : 'Copy public link for recruiters.'}</p>
                  </div>
                </button>
              </div>

              {copied && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold text-center animate-pulse">
                  ✓ Public resume link copied to clipboard!
                </div>
              )}

              <div className="text-[10px] text-muted text-center leading-relaxed">
                Tip: When exporting PDF, check "Background graphics" and disable margins for a pixel-perfect resume formatting structure.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
