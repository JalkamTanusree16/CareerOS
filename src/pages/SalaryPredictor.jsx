import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  TrendingUp,
  MapPin,
  Briefcase,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import { useApp } from '../context/AppContext';
import { salaryData } from '../data/mockData';

export default function SalaryPredictor() {
  const { addActivity } = useApp();
  const [skills, setSkills] = useState('React, Node.js');
  const [experience, setExperience] = useState('Senior Developer');
  const [certs, setCerts] = useState('AWS Developer');
  const [location, setLocation] = useState('Bangalore');

  const [loading, setLoading] = useState(false);
  const [predictedSalary, setPredictedSalary] = useState(null);
  const [comparisonChartData, setComparisonChartData] = useState([]);

  const handlePredict = (e) => {
    e.preventDefault();
    setLoading(true);
    setPredictedSalary(null);

    setTimeout(() => {
      // Find role index based on selection
      const idx = salaryData.roles.indexOf(experience) !== -1 ? salaryData.roles.indexOf(experience) : 2;
      
      // Select base list from location parameter
      const locKey = location.toLowerCase();
      const baseList = salaryData[locKey] || salaryData.bangalore;
      const baseSalary = baseList[idx];

      // Tweak salary based on inputs
      let modifier = 0;
      if (skills.toLowerCase().includes('react')) modifier += 1.5;
      if (skills.toLowerCase().includes('python')) modifier += 2.0;
      if (certs) modifier += 1.0;

      const finalVal = baseSalary + modifier;
      const minRange = Math.round(finalVal * 0.85);
      const maxRange = Math.round(finalVal * 1.15);

      setPredictedSalary({
        amount: Math.round(finalVal),
        min: minRange,
        max: maxRange,
        role: experience,
      });

      // Set comparison chart data
      setComparisonChartData([
        { name: 'Bangalore', Value: salaryData.bangalore[idx] },
        { name: 'Hyderabad', Value: salaryData.hyderabad[idx] },
        { name: 'Mumbai', Value: salaryData.mumbai[idx] },
        { name: 'Remote', Value: salaryData.remote[idx] }
      ]);

      addActivity('Predicted Salary Range', `${experience}: ₹${Math.round(finalVal)} LPA`, 'dollar-sign');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Header Panel */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Salary Predictor</h1>
        <p className="text-sm text-secondary mt-1">
          Estimate your career salary range based on location, certifications, technical skill sets, and work experience.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Input Form */}
        <div className="card p-6 lg:col-span-5 h-fit flex flex-col gap-6">
          <h3 className="font-bold text-sm text-primary flex items-center gap-1.5">
            <DollarSign className="h-4.5 w-4.5 text-indigo-400" />
            Parameters Estimator
          </h3>

          <form onSubmit={handlePredict} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Primary Skillset</label>
              <input
                type="text"
                value={skills}
                onChange={e => setSkills(e.target.value)}
                placeholder="e.g. React, Python"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Target Level / Role</label>
              <select
                value={experience}
                onChange={e => setExperience(e.target.value)}
                className="input-field"
              >
                {salaryData.roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Certifications</label>
              <input
                type="text"
                value={certs}
                onChange={e => setCerts(e.target.value)}
                placeholder="e.g. AWS DevOps Pro"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Target Location</label>
              <select
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="input-field"
              >
                <option>Bangalore</option>
                <option>Hyderabad</option>
                <option>Mumbai</option>
                <option>Remote</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 mt-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Calculating Benchmark...</span>
                </>
              ) : (
                <>
                  <TrendingUp className="h-4 w-4" />
                  <span>Estimate Market Salary</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Prediction Output */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {loading && (
            <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px]">
              <div className="h-12 w-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <p className="text-sm font-semibold text-secondary">Analyzing database compensation records...</p>
            </div>
          )}

          {!loading && !predictedSalary && (
            <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px] border-dashed border-2 border-subtle">
              <div className="p-4 rounded-full bg-secondary/80 text-muted">
                <DollarSign className="h-10 w-10 text-indigo-400/60" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-primary">No estimation calculated</h4>
                <p className="text-xs text-secondary mt-1 max-w-sm mx-auto">
                  Provide your target level, location, and skills in the estimator form to fetch details.
                </p>
              </div>
            </div>
          )}

          {predictedSalary && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 flex-1"
            >
              {/* Predicted Salary box */}
              <div className="card p-6 border-indigo-500/30 bg-gradient-to-br from-bg-card to-indigo-500/5 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                <div>
                  <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Estimated Median salary</span>
                  <span className="text-4xl font-black text-indigo-400 tracking-tight">₹{predictedSalary.amount} LPA</span>
                  <span className="text-xs text-secondary block mt-1.5">For {predictedSalary.role}</span>
                </div>
                <div className="w-full sm:w-auto p-4 rounded-2xl bg-secondary/50 border border-subtle text-xs text-left shrink-0">
                  <span className="text-muted block font-semibold mb-0.5">Estimated Range</span>
                  <span className="font-bold text-primary">₹{predictedSalary.min} - ₹{predictedSalary.max} LPA</span>
                </div>
              </div>

              {/* Benchmarking Comparison Chart */}
              <div className="card p-6">
                <h4 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-400" />
                  Regional Compensation Benchmark (LPA)
                </h4>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData}>
                      <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border)',
                          borderRadius: '0.75rem',
                          color: 'var(--text-primary)',
                          fontSize: '12px'
                        }}
                      />
                      <Bar dataKey="Value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
