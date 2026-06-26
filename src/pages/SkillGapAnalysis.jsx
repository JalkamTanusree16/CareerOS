import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
  Tooltip as RechartsTooltip
} from 'recharts';
import {
  Zap,
  TrendingUp,
  Award,
  BookOpen,
  ArrowRight,
  RefreshCw,
  Sliders,
  CheckCircle,
  AlertCircle,
  MapPin,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { skillRadarData } from '../data/mockData';

// Skill Heatmap data represent global market stats
const heatmapData = [
  { name: 'React', size: 420, salary: '₹18 LPA', volume: '12,400 postings' },
  { name: 'Node.js', size: 310, salary: '₹15 LPA', volume: '8,200 postings' },
  { name: 'TypeScript', size: 290, salary: '₹17 LPA', volume: '9,100 postings' },
  { name: 'Python (ML)', size: 270, salary: '₹20 LPA', volume: '7,400 postings' },
  { name: 'System Design', size: 240, salary: '₹24 LPA', volume: '5,100 postings' },
  { name: 'AWS Cloud', size: 210, salary: '₹19 LPA', volume: '4,800 postings' },
  { name: 'Go Lang', size: 160, salary: '₹22 LPA', volume: '3,200 postings' },
  { name: 'Kubernetes', size: 130, salary: '₹23 LPA', volume: '2,500 postings' },
];

export default function SkillGapAnalysis() {
  const { addActivity } = useApp();

  // Tabs: 'radar' vs 'heatmap'
  const [activeTab, setActiveTab] = useState('radar');

  // Input states
  const [targetRole, setTargetRole] = useState('Senior Frontend Engineer');
  const [currentSkills, setCurrentSkills] = useState('React, JavaScript, TypeScript, Node.js');
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const [radarData, setRadarData] = useState([]);
  const [priorityMatrix, setPriorityMatrix] = useState(null);

  const handleAnalyze = (e) => {
    e.preventDefault();
    setLoading(true);
    setAnalyzed(false);

    setTimeout(() => {
      setRadarData(skillRadarData);
      setPriorityMatrix({
        high: [
          { skill: 'System Design', gap: '30%', course: 'Grokking System Design Patterns' },
          { skill: 'DSA', gap: '25%', course: 'LeetCode Blind 75 Prep Course' }
        ],
        medium: [
          { skill: 'DevOps & CI/CD', gap: '25%', course: 'Docker & Kubernetes Fundamentals' },
          { skill: 'Node.js Backend', gap: '10%', course: 'Advanced Node.js & Microservices' }
        ],
        low: [
          { skill: 'JavaScript ES6+', gap: '5%', course: 'Deep Dive JS Masterclass' },
          { skill: 'React Framework', gap: '5%', course: 'React Docs & Clean Coding Patterns' }
        ]
      });

      addActivity('Analyzed Skill Gaps', `Target: ${targetRole}`, 'zap');
      setLoading(false);
      setAnalyzed(true);
    }, 1000);
  };

  // Custom Treemap Content block styler
  const CustomTreemapContent = (props) => {
    const { x, y, width, height, name, salary, volume } = props;
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          style={{
            fill: '#6366f1',
            stroke: 'var(--bg-card)',
            strokeWidth: 2,
            opacity: 0.85
          }}
        />
        {width > 50 && height > 30 && (
          <>
            <text
              x={x + 10}
              y={y + 20}
              fill="#fff"
              fontSize={11}
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              {name}
            </text>
            <text
              x={x + 10}
              y={y + 35}
              fill="#22d3ee"
              fontSize={9}
              fontWeight="medium"
              fontFamily="sans-serif"
            >
              {salary}
            </text>
          </>
        )}
      </g>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Skill Gap Analysis</h1>
          <p className="text-sm text-secondary mt-1">
            Compare your profile against target roles or explore global skill demand distributions.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex gap-1.5 p-1 rounded-2xl border border-subtle bg-secondary/50 max-w-sm h-11 items-center shrink-0">
          <button
            onClick={() => setActiveTab('radar')}
            className={`flex-1 rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'radar' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            Radar Gap Scan
          </button>
          <button
            onClick={() => setActiveTab('heatmap')}
            className={`flex-1 rounded-xl px-4 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'heatmap' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            Global Heatmap
          </button>
        </div>
      </div>

      {/* ----------------------------------------------------
          TAB 1: RADAR COMPARE & MATRICES
          ---------------------------------------------------- */}
      {activeTab === 'radar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs sidebar */}
          <div className="card p-6 lg:col-span-4 h-fit flex flex-col gap-6">
            <h3 className="font-bold text-sm text-primary flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-indigo-400" />
              Analyze Parameters
            </h3>

            <form onSubmit={handleAnalyze} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">Current Skills</label>
                <textarea
                  value={currentSkills}
                  onChange={e => setCurrentSkills(e.target.value)}
                  rows={3}
                  placeholder="e.g. React, JavaScript, Node.js"
                  className="input-field resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">Target Role</label>
                <select
                  value={targetRole}
                  onChange={e => setTargetRole(e.target.value)}
                  className="input-field"
                >
                  <option>Senior Frontend Engineer</option>
                  <option>Full Stack Developer</option>
                  <option>Backend Architect</option>
                  <option>Data Scientist / ML Engineer</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center py-3"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Comparing Matrices...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Analyze Skill Gaps</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results charts */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {loading && (
              <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px]">
                <div className="h-12 w-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                <p className="text-sm font-semibold text-secondary">Computing skill delta values...</p>
              </div>
            )}

            {!loading && !analyzed && (
              <div className="card p-12 flex flex-col items-center justify-center text-center gap-4 flex-1 h-full min-h-[300px] border-dashed border-2 border-subtle">
                <div className="p-4 rounded-full bg-secondary/80 text-muted">
                  <Zap className="h-10 w-10 text-indigo-400/60" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary">Ready to analyze</h4>
                  <p className="text-xs text-secondary mt-1 max-w-sm mx-auto">
                    Provide your current tech stack and select your target path to compare skill values.
                  </p>
                </div>
              </div>
            )}

            {analyzed && priorityMatrix && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Radar visualization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center card p-6 border-indigo-500/25 bg-gradient-to-br from-bg-card to-indigo-500/5">
                  <div>
                    <h3 className="font-extrabold text-base text-primary">Radar Analysis</h3>
                    <p className="text-xs text-secondary mt-1 leading-relaxed">
                      The radar diagram shows current vs target levels. Your major development goals are centered in <span className="font-semibold text-indigo-400">System Design</span> and <span className="font-semibold text-indigo-400">DSA</span>.
                    </p>
                    <div className="flex flex-col gap-1.5 mt-4 text-[11px] text-secondary">
                      <div className="flex items-center gap-2">
                        <span className="h-3 w-3 bg-indigo-500 rounded"></span>
                        <span>Your Skill Level</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-3 w-3 bg-cyan-500 rounded"></span>
                        <span>Target Level Required</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="var(--border)" />
                        <PolarAngleAxis dataKey="skill" stroke="var(--text-secondary)" fontSize={10} />
                        <Radar name="Current" dataKey="current" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                        <Radar name="Required" dataKey="required" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.1} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Priority Matrix list */}
                <div className="card p-6 space-y-5">
                  <h4 className="font-bold text-sm text-primary">Priority Roadmap Matrix</h4>

                  <div className="space-y-4">
                    <div>
                      <span className="badge badge-rose text-[9px] mb-2 font-bold uppercase tracking-wider">High Priority Gaps</span>
                      <div className="flex flex-col gap-2">
                        {priorityMatrix.high.map((h, i) => (
                          <div key={i} className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 p-3 rounded-xl bg-secondary/50 border border-subtle text-xs">
                            <div>
                              <span className="font-bold text-primary">{h.skill}</span>
                              <span className="text-[10px] text-muted block mt-0.5">Recommended: {h.course}</span>
                            </div>
                            <span className="text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded text-[10px] border border-rose-500/20 shrink-0 w-fit">
                              Gap: {h.gap}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="badge badge-amber text-[9px] mb-2 font-bold uppercase tracking-wider">Medium Priority Gaps</span>
                      <div className="flex flex-col gap-2">
                        {priorityMatrix.medium.map((m, i) => (
                          <div key={i} className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 p-3 rounded-xl bg-secondary/50 border border-subtle text-xs">
                            <div>
                              <span className="font-bold text-primary">{m.skill}</span>
                              <span className="text-[10px] text-muted block mt-0.5">Recommended: {m.course}</span>
                            </div>
                            <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded text-[10px] border border-amber-500/20 shrink-0 w-fit">
                              Gap: {m.gap}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="badge badge-indigo text-[9px] mb-2 font-bold uppercase tracking-wider">Low Priority Gaps</span>
                      <div className="flex flex-col gap-2">
                        {priorityMatrix.low.map((l, i) => (
                          <div key={i} className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 p-3 rounded-xl bg-secondary/50 border border-subtle text-xs">
                            <div>
                              <span className="font-bold text-primary">{l.skill}</span>
                              <span className="text-[10px] text-muted block mt-0.5">Recommended: {l.course}</span>
                            </div>
                            <span className="text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded text-[10px] border border-indigo-500/20 shrink-0 w-fit">
                              Gap: {l.gap}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 2: GLOBAL SKILL DEMAND HEATMAP
          ---------------------------------------------------- */}
      {activeTab === 'heatmap' && (
        <div className="card p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-primary flex items-center gap-1.5">
                <BarChart3 className="h-4.5 w-4.5 text-indigo-400" />
                Global Skill Treemap
              </h3>
              <p className="text-xs text-secondary mt-1">
                Visualizes skill demand parameters. Grid sizes represent total job postings count, colors indicate median salaries.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-subtle bg-secondary/50 p-2 text-[10px] font-bold text-indigo-400 uppercase">
              <Sparkles className="h-3.5 w-3.5" /> High demand index
            </div>
          </div>

          {/* Recharts Treemap component */}
          <div className="h-80 w-full rounded-2xl overflow-hidden border border-subtle relative bg-secondary/25 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={heatmapData}
                dataKey="size"
                aspectRatio={4 / 3}
                stroke="var(--border)"
                content={<CustomTreemapContent />}
              >
                <RechartsTooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="card p-3 font-sans text-xs text-secondary bg-card border border-subtle shadow-xl space-y-1">
                          <span className="font-bold text-primary text-sm block">{data.name}</span>
                          <p>Median Salary: <span className="font-bold text-cyan-400">{data.salary}</span></p>
                          <p>Job Volume: <span className="font-bold text-indigo-400">{data.volume}</span></p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </Treemap>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
              <span className="text-muted block font-semibold">Top salary Skill</span>
              <span className="font-bold text-primary">System Design (₹24 LPA)</span>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
              <span className="text-muted block font-semibold">Highest volume Skill</span>
              <span className="font-bold text-primary">React (12,400 jobs)</span>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
              <span className="text-muted block font-semibold">Fastest growing</span>
              <span className="font-bold text-emerald-400">Go Lang (+18% YoY)</span>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-subtle">
              <span className="text-muted block font-semibold">Cloud Leader</span>
              <span className="font-bold text-primary">AWS (84% listings)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
