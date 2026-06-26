import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Sparkles,
  TrendingUp,
  Cpu,
  ChevronRight,
  ListPlus,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { useApp } from '../context/AppContext';
import { careerPredictions } from '../data/mockData';

export default function CareerPrediction() {
  const { addActivity } = useApp();
  const [skillsInput, setSkillsInput] = useState('React, JavaScript, TypeScript');
  const [cgpa, setCgpa] = useState('8.5');
  const [certifications, setCertifications] = useState('AWS Cloud Practitioner');
  const [projects, setProjects] = useState('E-Commerce Platform, Chat Application');
  const [interests, setInterests] = useState('Frontend UI, DevOps');
  const [domain, setDomain] = useState('Web Development');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Chart data matching prediction
  const [chartData, setChartData] = useState([]);

  const handlePredict = (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // Dynamic mapping from inputs to custom result
    setTimeout(() => {
      let matchedKey = 'default';
      const lowercaseSkills = skillsInput.toLowerCase();
      if (lowercaseSkills.includes('react')) {
        matchedKey = 'React';
      } else if (lowercaseSkills.includes('python') || lowercaseSkills.includes('machine') || lowercaseSkills.includes('data')) {
        matchedKey = 'Python';
      } else if (lowercaseSkills.includes('java') || lowercaseSkills.includes('spring')) {
        matchedKey = 'Java';
      }

      const prediction = careerPredictions[matchedKey];
      setResult(prediction);

      // Generate dynamic radar metrics based on prediction confidence
      setChartData([
        { subject: 'Skills Fit', A: prediction.confidence, B: 90, fullMark: 100 },
        { subject: 'Project Relevance', A: cgpa > 8 ? 85 : 70, B: 80, fullMark: 100 },
        { subject: 'Certs Alignment', A: certifications ? 90 : 50, B: 85, fullMark: 100 },
        { subject: 'Academic Fit', A: parseFloat(cgpa) * 10 || 75, B: 80, fullMark: 100 },
        { subject: 'Interest Match', A: 95, B: 85, fullMark: 100 },
      ]);

      addActivity('Ran Career Prediction', `Predicted Role: ${prediction.role}`, 'brain');
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">AI Career Prediction</h1>
        <p className="text-sm text-secondary mt-1">
          Predict your ideal role using advanced machine learning models trained on millions of developer profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Input Form */}
        <div className="card p-6 lg:col-span-5 h-fit">
          <h3 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-indigo-400" />
            Profile Analyser Inputs
          </h3>

          <form onSubmit={handlePredict} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Skills (comma separated)</label>
              <input
                type="text"
                value={skillsInput}
                onChange={e => setSkillsInput(e.target.value)}
                placeholder="e.g. React, Node.js, Python"
                className="input-field"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">CGPA</label>
                <input
                  type="text"
                  value={cgpa}
                  onChange={e => setCgpa(e.target.value)}
                  placeholder="e.g. 8.5"
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">Preferred Domain</label>
                <select
                  value={domain}
                  onChange={e => setDomain(e.target.value)}
                  className="input-field"
                >
                  <option>Web Development</option>
                  <option>Data Science & AI</option>
                  <option>Cloud & DevOps</option>
                  <option>Mobile Apps</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Certifications</label>
              <input
                type="text"
                value={certifications}
                onChange={e => setCertifications(e.target.value)}
                placeholder="e.g. AWS Developer, Oracle Java"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Notable Projects</label>
              <input
                type="text"
                value={projects}
                onChange={e => setProjects(e.target.value)}
                placeholder="e.g. E-Commerce Backend, Chatbot"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1.5">Interests</label>
              <input
                type="text"
                value={interests}
                onChange={e => setInterests(e.target.value)}
                placeholder="e.g. Web3, UI/UX design, Microservices"
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 mt-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Analyzing Profile...</span>
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4" />
                  <span>Predict My Path</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Prediction Result Card */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {loading && (
            <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px]">
              <div className="h-12 w-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <p className="text-sm font-semibold text-secondary">AI Coach is calculating fit indexes...</p>
            </div>
          )}

          {!loading && !result && (
            <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px] border-dashed border-2 border-subtle">
              <div className="p-4 rounded-full bg-secondary/80 text-muted">
                <Brain className="h-10 w-10 text-indigo-400/60" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-primary">No prediction calculated</h4>
                <p className="text-xs text-secondary mt-1 max-w-sm mx-auto">
                  Provide your skills, projects, and CGPA in the form on the left, then click predict to launch analysis.
                </p>
              </div>
            </div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-6 border-indigo-500/30 bg-gradient-to-br from-bg-card to-indigo-500/5 shadow-2xl space-y-6 flex-1"
            >
              <div className="flex justify-between items-start pb-4 border-b border-subtle">
                <div>
                  <div className="badge badge-indigo mb-2">Primary Prediction</div>
                  <h2 className="text-2xl font-black text-primary">{result.role}</h2>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Confidence Score</span>
                  <span className="text-3xl font-extrabold text-indigo-400">{result.confidence}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
                  <span className="text-muted block font-semibold mb-0.5">Market Demand</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {result.demand}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
                  <span className="text-muted block font-semibold mb-0.5">Average Salary range</span>
                  <span className="font-bold text-primary">{result.salary}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-secondary mb-2 uppercase tracking-wider">Role Description</h4>
                <p className="text-xs text-secondary leading-relaxed bg-secondary/20 p-3 rounded-xl border border-subtle">
                  Responsible for the design, architecture, implementation, and maintenance of high-performance {result.role.toLowerCase()} platforms matching contemporary industry design methodologies.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-bold text-secondary mb-2.5 uppercase tracking-wider">Alternative Career Options</h4>
                  <div className="flex flex-col gap-2">
                    {result.alt.map((altRole, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-primary p-2 rounded-lg bg-secondary/35 border border-subtle">
                        <ChevronRight className="h-3 w-3 text-indigo-400" />
                        <span className="font-medium">{altRole}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-secondary mb-2.5 uppercase tracking-wider">Profile Match Metrics</h4>
                  <div className="h-44 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                        <PolarGrid stroke="var(--border)" />
                        <PolarAngleAxis dataKey="subject" stroke="var(--text-secondary)" fontSize={9} />
                        <Radar name="Match" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
