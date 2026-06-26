import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import {
  TrendingUp,
  Brain,
  Search,
  FileText,
  Zap,
  Map,
  Code,
  Mic,
  DollarSign,
  MessageSquare,
  Award,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  BookOpen
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  skillGrowthData,
  weeklyLearningData,
  jobMatchData,
  careerProgressData
} from '../data/mockData';

export default function Dashboard() {
  const { user, activityFeed, addActivity } = useApp();
  const navigate = useNavigate();

  const kpis = [
    { label: 'Career Readiness Score', val: user.careerScore, max: 100, color: 'text-indigo-400', border: 'border-indigo-500/20', bg: 'bg-indigo-500/5', icon: Brain, path: '/prediction' },
    { label: 'Resume ATS Score', val: user.atsScore, max: 100, color: 'text-cyan-400', border: 'border-cyan-500/20', bg: 'bg-cyan-500/5', icon: FileText, path: '/resume' },
    { label: 'Job Match Percentage', val: user.jobMatchPct, max: 100, color: 'text-purple-400', border: 'border-purple-500/20', bg: 'bg-purple-500/5', icon: Search, path: '/jobs' },
    { label: 'Interview Readiness Score', val: user.interviewScore, max: 100, color: 'text-rose-400', border: 'border-rose-500/20', bg: 'bg-rose-500/5', icon: Mic, path: '/interview' },
  ];

  const quickActions = [
    { label: 'Analyze Resume', desc: 'Scan against target roles', icon: FileText, path: '/resume', color: 'from-indigo-600 to-indigo-700' },
    { label: 'Generate Roadmap', desc: 'Personalized AI path', icon: Map, path: '/roadmap', color: 'from-purple-600 to-purple-700' },
    { label: 'Find Jobs', desc: 'Tailored matching postings', icon: Search, path: '/jobs', color: 'from-cyan-600 to-cyan-700' },
    { label: 'Talk to AI Coach', desc: '24/7 AI career guidance', icon: MessageSquare, path: '/coach', color: 'from-emerald-600 to-emerald-700' },
  ];

  return (
    <div className="space-y-8">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Career Dashboard</h1>
          <p className="text-sm text-secondary mt-1">
            Welcome back, <span className="font-semibold text-indigo-400">{user.name}</span>. Here is your AI Career intelligence snapshot.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-subtle bg-card p-3 shadow-lg max-w-sm">
          <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse shrink-0" />
          <p className="text-xs text-secondary leading-relaxed">
            <span className="font-bold text-primary">AI Insight:</span> Add Docker & Kubernetes to boost job matches by <span className="text-emerald-400 font-bold">14%</span>.
          </p>
        </div>
      </div>

      {/* Top KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => navigate(kpi.path)}
              className={`card p-6 flex flex-col justify-between cursor-pointer border ${kpi.border} ${kpi.bg}`}
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-semibold text-secondary max-w-[80%] leading-snug">{kpi.label}</span>
                <div className={`p-2 rounded-xl bg-card border border-subtle ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className={`text-4xl font-extrabold ${kpi.color}`}>{kpi.val}</span>
                <span className="text-xs text-muted">/ {kpi.max}</span>
              </div>
              {/* Progress bar visual indicator */}
              <div className="w-full bg-secondary/50 rounded-full h-1.5 mt-3 overflow-hidden border border-subtle">
                <div
                  className={`h-full rounded-full ${
                    kpi.color.includes('indigo')
                      ? 'bg-indigo-500'
                      : kpi.color.includes('cyan')
                      ? 'bg-cyan-500'
                      : kpi.color.includes('purple')
                      ? 'bg-purple-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${(kpi.val / kpi.max) * 100}%` }}
                ></div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Charts & Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart 1: Skill Growth Trend */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm text-primary flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-indigo-400" />
              Skill Growth Trend
            </h3>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-semibold">Updated weekly</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={skillGrowthData}>
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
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
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Job Match Analytics */}
        <div className="card p-6">
          <h3 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
            <Search className="h-4 w-4 text-cyan-400" />
            Job Match Analytics
          </h3>
          <div className="h-56 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={jobMatchData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {jobMatchData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '0.75rem',
                    color: 'var(--text-primary)',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-primary">{user.jobMatchPct}%</span>
              <span className="text-[10px] text-muted uppercase tracking-wider font-semibold">Average Match</span>
            </div>
          </div>
          <div className="flex justify-around text-xs text-secondary mt-2">
            {jobMatchData.map((j, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: j.color }}></span>
                <span>{j.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Career Progress Timeline */}
        <div className="card p-6 lg:col-span-2">
          <h3 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
            <Award className="h-4 w-4 text-purple-400" />
            Career Progress Timeline
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={careerProgressData}>
                <defs>
                  <linearGradient id="colorSkills" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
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
                <Area type="monotone" dataKey="skills" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSkills)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="projects" stroke="#06b6d4" fillOpacity={0} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Weekly Learning Activity */}
        <div className="card p-6">
          <h3 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            Weekly Learning Activity
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyLearningData}>
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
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
                <Bar dataKey="hours" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Widgets & Quick Actions Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Quick Actions Panel */}
        <div className="card p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-primary mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      addActivity(action.label, 'Opened via Quick Actions');
                      navigate(action.path);
                    }}
                    className={`flex flex-col items-start gap-2 rounded-xl p-3 bg-gradient-to-br ${action.color} text-white shadow hover:scale-102 active:scale-98 transition-all text-left`}
                  >
                    <Icon className="h-5 w-5 opacity-90" />
                    <div>
                      <h4 className="font-bold text-xs leading-none">{action.label}</h4>
                      <p className="text-[9px] opacity-80 mt-1">{action.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-6 border-t border-subtle pt-4 flex justify-between items-center text-xs text-secondary">
            <span>Explore all features via sidebar</span>
            <ChevronRight className="h-4 w-4 text-muted" />
          </div>
        </div>

        {/* Recommended & Missing Widgets */}
        <div className="card p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-primary mb-3">AI Suggestions</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-secondary/50 border border-subtle">
                <div>
                  <h4 className="font-semibold text-xs text-primary">Recommended Role</h4>
                  <p className="text-[10px] text-indigo-400 font-bold mt-0.5">Senior Frontend Engineer</p>
                </div>
                <button onClick={() => navigate('/prediction')} className="p-1 rounded-lg hover:bg-card-hover text-secondary hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="p-2.5 rounded-xl bg-secondary/50 border border-subtle">
                <h4 className="font-semibold text-xs text-primary mb-1">Missing Target Skills</h4>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="badge badge-rose text-[9px]">Go</span>
                  <span className="badge badge-rose text-[9px]">Kubernetes</span>
                  <span className="badge badge-rose text-[9px]">System Design</span>
                </div>
              </div>

              <div className="flex justify-between items-center p-2.5 rounded-xl bg-secondary/50 border border-subtle">
                <div>
                  <h4 className="font-semibold text-xs text-primary">Recommended Project</h4>
                  <p className="text-[10px] text-cyan-400 font-bold mt-0.5">Real-time Collaborative Editor</p>
                </div>
                <button onClick={() => navigate('/projects')} className="p-1 rounded-lg hover:bg-card-hover text-secondary hover:text-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-subtle pt-3 text-xs text-secondary flex justify-between items-center">
            <span>Certification: AWS DevOps Pro</span>
            <span className="text-[10px] text-amber-500 font-bold">Planned</span>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="card p-6">
          <h3 className="font-bold text-sm text-primary mb-4">Recent Activity</h3>
          <div className="flex flex-col gap-3 max-h-64 overflow-y-auto scrollbar-thin">
            {activityFeed.map((act) => (
              <div key={act.id} className="flex gap-3 text-xs">
                <div className="h-7 w-7 rounded-lg bg-secondary border border-subtle flex items-center justify-center shrink-0">
                  {act.icon === 'file' ? (
                    <FileText className="h-3.5 w-3.5 text-indigo-400" />
                  ) : act.icon === 'briefcase' ? (
                    <Search className="h-3.5 w-3.5 text-cyan-400" />
                  ) : act.icon === 'check' ? (
                    <Zap className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-primary truncate leading-tight">{act.action}</p>
                  <p className="text-[10px] text-muted truncate mt-0.5">{act.detail}</p>
                </div>
                <span className="text-[10px] text-muted shrink-0">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
