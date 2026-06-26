import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Award,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Volume2,
  Terminal,
  Play,
  CheckCircle,
  HelpCircle,
  Video,
  Pause
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';
import { useApp } from '../context/AppContext';

export default function InterviewReadiness() {
  const { user, addActivity, addNotification } = useApp();

  // Mode tabs: 'stats', 'coding', 'voice'
  const [activeTab, setActiveTab] = useState('stats');

  // ----------------------------------------------------
  // MODE 1: ORIGINAL STATS DETAILS
  // ----------------------------------------------------
  const sections = [
    { label: 'Technical Readiness', score: 78, color: 'bg-indigo-500' },
    { label: 'System Design Readiness', score: 62, color: 'bg-purple-500' },
    { label: 'Aptitude Readiness', score: 85, color: 'bg-cyan-500' },
    { label: 'Communication Readiness', score: 71, color: 'bg-emerald-500' },
  ];
  const weakAreas = [
    { topic: 'Dynamic Programming', reason: 'Failed 2 out of 3 mock tests on Knapsack variants' },
    { topic: 'Load Balancers & Caching', reason: 'Struggled to detail cache eviction policies in System Design mock' },
    { topic: 'Pacing & Tone Modulation', reason: 'Speech speed was measured 15% faster than average during mock interviews' }
  ];
  const resources = [
    { title: 'System Design Primer (GitHub)', type: 'Open Source Book', path: 'https://github.com/donnemartin/system-design-primer' },
    { title: 'LeetCode Top Interview 150', type: 'Practice List', path: 'https://leetcode.com/studyplan/top-interview-questions/' },
    { title: 'Star Method for Behavioral Questions', type: 'Articles Guide', path: 'https://www.google.com' }
  ];
  const trendData = [
    { week: 'Wk 1', score: 55 },
    { week: 'Wk 2', score: 60 },
    { week: 'Wk 3', score: 64 },
    { week: 'Wk 4', score: 71 },
  ];
  const scoreChartData = [{ name: 'Readiness', value: user.interviewScore, fill: '#8b5cf6' }];

  // ----------------------------------------------------
  // MODE 2: INTERACTIVE CODING ARENA STATE
  // ----------------------------------------------------
  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [codeText, setCodeText] = useState(`function twoSum(nums, target) {
  // Write your optimization logic here
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`);
  const [codeRunning, setCodeRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([
    'Welcome to CareerOS Coding Sandbox v1.0.0',
    'Click "Run Tests" to execute compiled code block.'
  ]);

  const handleRunCode = () => {
    setCodeRunning(true);
    setTerminalLogs(prev => [...prev, '> Compiling code structure...']);

    setTimeout(() => {
      setTerminalLogs(prev => [
        ...prev,
        '✔ Code Compiled successfully with 0 warnings.',
        '🚀 Executing test cases...',
        'Test Case 1: nums=[2,7,11,15], target=9 -> Output: [0,1] | PASS',
        'Test Case 2: nums=[3,2,4], target=6 -> Output: [1,2] | PASS',
        '💯 All tests passed successfully!'
      ]);
      addNotification('insight', 'Coding challenge solved! Performance percentile: 92%');
      addActivity('Coding Challenge Run', 'Solved Two Sum in Javascript', 'code');
      setCodeRunning(false);
    }, 1200);
  };

  // ----------------------------------------------------
  // MODE 3: VOICE MOCK SIMULATOR STATE
  // ----------------------------------------------------
  const [recording, setRecording] = useState(false);
  const [voiceStep, setVoiceStep] = useState('ready'); // 'ready', 'recording', 'evaluating', 'result'
  const [speechTranscript, setSpeechTranscript] = useState('');
  const [voiceEvaluation, setVoiceEvaluation] = useState(null);

  const startVoiceRecording = () => {
    setRecording(true);
    setVoiceStep('recording');
    setSpeechTranscript('Listening to audio feed...');
  };

  const stopVoiceRecording = () => {
    setRecording(false);
    setVoiceStep('evaluating');

    setTimeout(() => {
      setSpeechTranscript(
        "I led the development of a React dashboard that handled real-time charts. We optimized database query loops, reducing our backend fetch delay by thirty-five percent."
      );
      setVoiceEvaluation({
        pacing: '120 WPM (Optimal speed)',
        volume: 'Excellent vocal intensity',
        grade: 'A',
        gaps: 'Pacing was perfect. Added relevant metrics (35% speed improvement).'
      });
      addNotification('insight', 'Voice mock completed. Communication Score: 85%');
      addActivity('Voice Mock Practice', 'Behavioral Question Response', 'mic');
      setVoiceStep('result');
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Interview Readiness</h1>
          <p className="text-sm text-secondary mt-1">
            Analyze your behavioral metrics, solve programming problems, or mock behavioral questions using voice.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1.5 p-1 rounded-2xl border border-subtle bg-secondary/50 max-w-sm h-11 items-center shrink-0">
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'stats' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            Metrics
          </button>
          <button
            onClick={() => setActiveTab('coding')}
            className={`flex-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'coding' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            Coding Arena
          </button>
          <button
            onClick={() => setActiveTab('voice')}
            className={`flex-1 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              activeTab === 'voice' ? 'bg-indigo-600 text-white shadow' : 'text-secondary hover:text-primary'
            }`}
          >
            Voice Practice
          </button>
        </div>
      </div>

      {/* ----------------------------------------------------
          TAB 1: ORIGINAL METRICS SCREEN
          ---------------------------------------------------- */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Semicircle circular gauge card */}
            <div className="card p-6 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-bg-card to-purple-500/5 border-purple-500/20">
              <div className="h-32 w-32 shrink-0 relative flex items-center justify-center bg-secondary/40 rounded-full border border-subtle">
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-black text-primary">{user.interviewScore}</span>
                  <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Readiness %</span>
                </div>
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="font-extrabold text-lg text-primary flex items-center gap-1.5">
                  <Volume2 className="h-5 w-5 text-purple-400" />
                  Readiness Evaluation
                </h3>
                <p className="text-xs text-secondary leading-relaxed">
                  Your circular readiness metric has increased by <span className="text-emerald-400 font-bold">7%</span> this week due to strong scores in Aptitude mocks. Focusing on System Design caches can push you to the <span className="font-bold text-indigo-400">"Excellent" bracket</span>.
                </p>
              </div>
            </div>

            {/* Performance breakdowns */}
            <div className="card p-6 space-y-5">
              <h4 className="font-bold text-sm text-primary">Technical Performance Breakdown</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {sections.map((sect, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-secondary">{sect.label}</span>
                      <span className="text-primary">{sect.score}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className={`progress-fill ${sect.color}`} style={{ width: `${sect.score}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Areas */}
            <div className="card p-6 space-y-4">
              <h4 className="font-bold text-sm text-primary flex items-center gap-1.5">
                <AlertTriangle className="h-4.5 w-4.5 text-rose-500" />
                Weak Areas & Action Items
              </h4>
              <div className="flex flex-col gap-3">
                {weakAreas.map((w, idx) => (
                  <div key={idx} className="flex gap-3 p-3 rounded-xl bg-secondary/50 border border-subtle text-xs items-start">
                    <span className="badge badge-rose text-[9px] uppercase tracking-wider shrink-0 w-fit mt-0.5">Critical</span>
                    <div>
                      <h5 className="font-bold text-primary">{w.topic}</h5>
                      <p className="text-secondary mt-0.5 leading-snug">{w.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="card p-6">
              <h4 className="font-bold text-sm text-primary mb-4 flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-purple-400" />
                Progress Score Trend
              </h4>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="week" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                        borderRadius: '0.75rem',
                        color: 'var(--text-primary)',
                        fontSize: '11px'
                      }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card p-6 flex flex-col justify-between flex-1">
              <div>
                <h4 className="font-bold text-sm text-primary mb-4">Recommended Resources</h4>
                <div className="flex flex-col gap-3">
                  {resources.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.path}
                      target="_blank"
                      rel="noreferrer"
                      className="flex justify-between items-center p-2.5 rounded-xl bg-secondary hover:bg-card-hover border border-subtle transition-all text-xs text-left group"
                    >
                      <div>
                        <h5 className="font-bold text-primary group-hover:text-indigo-400 transition-colors">{res.title}</h5>
                        <span className="text-[10px] text-muted block mt-0.5">{res.type}</span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted group-hover:text-indigo-400 transform group-hover:translate-x-1 transition-all shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
              <button onClick={() => setActiveTab('voice')} className="btn-primary w-full justify-center py-3 mt-6 text-xs">
                Launch Voice Practice Mode
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 2: CODING SANDBOX SANDBOX
          ---------------------------------------------------- */}
      {activeTab === 'coding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Question layout */}
          <div className="card p-6 lg:col-span-5 flex flex-col gap-5">
            <div>
              <span className="badge badge-emerald text-[9px] uppercase font-black">Medium</span>
              <h3 className="text-lg font-black text-primary mt-1.5">Two Sum Optimization</h3>
              <span className="text-[10px] text-muted font-bold block uppercase mt-0.5">Focus: Map Arrays, Time Complexity</span>
            </div>

            <div className="text-xs text-secondary space-y-3 leading-relaxed">
              <p>
                Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.
              </p>
              <p>
                You may assume that each input would have exactly one solution, and you may not use the same element twice.
              </p>
              <div className="bg-secondary/40 p-3 rounded-xl border border-subtle font-mono text-[10px]">
                <span className="font-bold text-primary block">Example 1:</span>
                Input: nums = [2,7,11,15], target = 9 <br />
                Output: [0,1] <br />
                Explanation: nums[0] + nums[1] == 9, we return [0, 1].
              </div>
            </div>
          </div>

          {/* Sandbox Editor & Terminal Console */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="card p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-subtle pb-3">
                <span className="text-xs font-bold text-primary">Interactive Code Editor</span>
                <select
                  value={codeLanguage}
                  onChange={e => setCodeLanguage(e.target.value)}
                  className="input-field py-1 text-xs w-32"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                </select>
              </div>

              <textarea
                value={codeText}
                onChange={e => setCodeText(e.target.value)}
                className="w-full h-64 p-4 rounded-xl bg-primary text-slate-200 font-mono text-xs border border-subtle focus:outline-none"
              />

              <div className="flex justify-end">
                <button
                  onClick={handleRunCode}
                  disabled={codeRunning}
                  className="btn-primary px-5 py-2.5 text-xs font-bold"
                >
                  {codeRunning ? (
                    <>
                      <RefreshCw className="h-4.5 w-4.5 animate-spin" /> Compiling...
                    </>
                  ) : (
                    <>
                      <Play className="h-4.5 w-4.5" /> Run Tests
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Simulated output console */}
            <div className="card p-4 bg-primary text-emerald-400 font-mono text-[11px] space-y-2 border border-subtle">
              <span className="text-slate-400 font-bold block flex items-center gap-1.5">
                <Terminal className="h-4 w-4" /> Sandbox Console logs
              </span>
              <div className="h-32 overflow-y-auto scrollbar-thin space-y-1">
                {terminalLogs.map((log, idx) => (
                  <p key={idx} className={log.includes('Output:') ? 'text-indigo-400' : log.includes('✔') || log.includes('💯') ? 'text-emerald-400' : 'text-slate-300'}>
                    {log}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          TAB 3: VOICE MOCK SIMULATOR
          ---------------------------------------------------- */}
      {activeTab === 'voice' && (
        <div className="card p-8 flex flex-col items-center justify-center text-center gap-6 max-w-2xl mx-auto">
          <div className="p-4 rounded-full bg-indigo-500/10 text-indigo-400">
            <Mic className="h-10 w-10" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-primary">Voice Behavioral Interview Coach</h3>
            <p className="text-xs text-secondary mt-1 max-w-md mx-auto">
              Answer the behavioral query using speech feedback logs. Evaluate articulation pacing index ratings.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-secondary/50 border border-subtle w-full text-xs font-medium italic text-indigo-400 text-left">
            "Describe a time you faced a heavy technical optimization blocker, and how did you resolve it?"
          </div>

          {/* Voice status steps */}
          <div className="w-full space-y-6">
            {voiceStep === 'ready' && (
              <button onClick={startVoiceRecording} className="btn-primary px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-500/20 text-xs">
                Start Speaking Now
              </button>
            )}

            {voiceStep === 'recording' && (
              <div className="flex flex-col items-center gap-4">
                {/* SVG audio waveform */}
                <div className="flex gap-1 h-12 items-center">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1].map((val, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ height: [10, val * 6, 10] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: idx * 0.05 }}
                      className="w-1 bg-indigo-500 rounded-full"
                    />
                  ))}
                </div>
                <button onClick={stopVoiceRecording} className="btn-secondary border-rose-500/50 hover:bg-rose-500/10 text-rose-400 px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 font-bold">
                  <Pause className="h-4.5 w-4.5" /> Stop & Evaluate Speech
                </button>
              </div>
            )}

            {voiceStep === 'evaluating' && (
              <div className="flex flex-col items-center gap-2">
                <RefreshCw className="h-8 w-8 text-indigo-400 animate-spin" />
                <span className="text-xs text-secondary">Analyzing tone modulation index...</span>
              </div>
            )}

            {voiceStep === 'result' && voiceEvaluation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 w-full text-left"
              >
                <div className="p-4 rounded-2xl bg-secondary/50 border border-subtle space-y-2">
                  <span className="text-[10px] text-muted font-bold block uppercase tracking-wider">Speech-to-Text Transcription</span>
                  <p className="text-xs text-secondary leading-relaxed font-semibold italic">"{speechTranscript}"</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                    <span className="text-muted block font-semibold mb-0.5">Articulation Grade</span>
                    <span className="font-extrabold text-indigo-400 text-lg">{voiceEvaluation.grade}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                    <span className="text-muted block font-semibold mb-0.5">Pacing Score</span>
                    <span className="font-extrabold text-cyan-400 text-sm">{voiceEvaluation.pacing}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-secondary/50 border border-subtle">
                  <span className="text-[10px] text-muted font-bold block uppercase tracking-wider mb-1">AI Advisor Critic</span>
                  <p className="text-xs text-secondary leading-relaxed">{voiceEvaluation.gaps}</p>
                </div>

                <button onClick={() => setVoiceStep('ready')} className="btn-secondary w-full justify-center py-2.5 text-xs font-bold">
                  Retry Mock Question
                </button>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
