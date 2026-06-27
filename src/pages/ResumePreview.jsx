import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ResumePreview() {
  const { user } = useApp();
  const { username } = useParams();

  // Pre-configured structured bullets & contents
  const builderName = username ? decodeURIComponent(username).replace('-', ' ') : user.name;
  const builderRole = user.title;
  const builderEmail = 'alex.johnson@email.com';
  const builderPhone = '+91 98765 43210';
  const builderLocation = 'Bangalore, India';
  const builderSkills = 'React, TypeScript, Node.js, AWS, MongoDB, GraphQL';
  const builderBullets = [
    'Led development of a scalable cloud-first e-commerce frontend architecture.',
    'Optimized database queries decreasing page loads by 35% across all client portals.',
    'Integrated payments gateways and configured CI/CD deployment runs.'
  ];
  const builderCerts = 'AWS Cloud Practitioner, Meta Frontend Dev';
  const builderCollege = user.education.college || 'IIT Bombay';
  const builderDegree = user.education.degree || 'B.Tech Computer Science';
  const builderCgpa = user.education.cgpa || 8.4;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-10 px-4 print:p-0 print:bg-white">
      {/* Control bar (hidden on print) */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-6 bg-slate-800 border border-slate-700/50 rounded-2xl p-4 shadow-xl print:hidden text-xs">
        <Link to="/" className="flex items-center gap-1.5 text-slate-300 hover:text-white font-bold transition-all">
          <ArrowLeft className="h-4 w-4" /> Back to CareerOS
        </Link>
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-indigo-600/20"
          >
            <Printer className="h-4 w-4" /> Print / Save PDF
          </button>
        </div>
      </div>

      {/* Printable Sheet */}
      <div className="w-full max-w-4xl bg-white border border-slate-200 shadow-2xl p-12 text-slate-800 font-serif leading-relaxed print:p-0 print:border-none print:shadow-none min-h-[1000px] text-xs">
        {/* Header contact */}
        <div className="text-center space-y-2 border-b-2 border-slate-800 pb-4">
          <h2 className="text-2xl font-bold tracking-wide uppercase text-slate-900">{builderName}</h2>
          <p className="italic font-sans text-sm text-slate-600 font-semibold">{builderRole}</p>
          <div className="flex justify-center gap-4 text-[10px] text-slate-600 font-sans mt-1">
            <span>{builderEmail}</span>
            <span>•</span>
            <span>{builderPhone}</span>
            <span>•</span>
            <span>{builderLocation}</span>
          </div>
        </div>

        {/* Core Skills section */}
        <div className="mt-6 space-y-1.5">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">TECHNICAL SKILLS</h3>
          <p className="text-slate-700 leading-normal">{builderSkills}</p>
        </div>

        {/* Experience section */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">PROFESSIONAL EXPERIENCE</h3>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-900">
              <span>SYSTEMS ENGINEER</span>
              <span className="font-sans text-[10px]">2024 - PRESENT</span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-700 text-left">
              {builderBullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education section */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">EDUCATION</h3>
          <div className="flex justify-between items-start text-xs font-bold text-slate-900">
            <div>
              <span>{builderDegree}</span>
              <span className="font-normal block text-slate-600 italic text-[10px]">{builderCollege}</span>
            </div>
            <span className="font-sans text-[10px]">CGPA: {builderCgpa}</span>
          </div>
        </div>

        {/* Certifications section */}
        <div className="mt-6 space-y-1.5">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">CERTIFICATIONS</h3>
          <p className="text-slate-700">{builderCerts}</p>
        </div>
      </div>
    </div>
  );
}
