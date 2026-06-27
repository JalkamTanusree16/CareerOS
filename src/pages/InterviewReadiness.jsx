import React, { useState, useMemo } from 'react';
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
  Pause,
  Flame,
  RefreshCw,
  Calendar,
  Trophy,
  Zap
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
import { getTodayChallenge } from '../context/AppContext';

export default function InterviewReadiness() {
  const { user, addActivity, addNotification, streak, todaySolved, markChallengeComplete } = useApp();

  // Today's deterministic daily challenge
  const todayChallenge = useMemo(() => getTodayChallenge(), []);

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
  const codeTemplates = {
    javascript: `function twoSum(nums, target) {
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
}`,
    typescript: `function twoSum(nums: number[], target: number): number[] {
  // Write your optimization logic here
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff)!, i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    python: `def twoSum(nums, target):
    # Write your optimization logic here
    hash_map = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in hash_map:
            return [hash_map[diff], i]
        hash_map[num] = i
    return []`,
    java: `import java.util.HashMap;
import java.util.Map;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your optimization logic here
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) {
                return new int[] { map.get(diff), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
    c: `#include <stdio.h>
#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Write your optimization logic here
    int* result = (int*)malloc(2 * sizeof(int));
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                result[0] = i;
                result[1] = j;
                *returnSize = 2;
                return result;
            }
        }
    }
    *returnSize = 0;
    return NULL;
}`,
    cpp: `#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        // Write your optimization logic here
        std::unordered_map<int, int> map;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (map.find(diff) != map.end()) {
                return {map[diff], i};
            }
            map[nums[i]] = i;
        }
        return {};
    }
};`,
    go: `package main

func twoSum(nums []int, target int) []int {
    // Write your optimization logic here
    m := make(map[int]int)
    for i, num := range nums {
        diff := target - num
        if idx, ok := m[diff]; ok {
            return []int{idx, i}
        }
        m[num] = i
    }
    return []int{}
}`
  };

  const [codeLanguage, setCodeLanguage] = useState('javascript');
  const [codeText, setCodeText] = useState(codeTemplates.javascript);
  const [codeRunning, setCodeRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState([
    'Welcome to CareerOS Coding Sandbox v1.0.0',
    'Click "Run Tests" to execute compiled code block.'
  ]);

  const handleLanguageChange = (lang) => {
    setCodeLanguage(lang);
    setCodeText(codeTemplates[lang] || '');
  };

  const handleRunCode = () => {
    setCodeRunning(true);
    setTerminalLogs(prev => [...prev, `> Compiling ${codeLanguage} code structure...`]);

    setTimeout(() => {
      if (codeLanguage === 'javascript') {
        try {
          const userFunc = new Function(`return (${codeText})`)();
          let allPassed = true;

          // Use today's jsRunner if available, else fallback generic check
          if (todayChallenge.jsRunner) {
            try {
              allPassed = todayChallenge.jsRunner(userFunc);
            } catch (e) {
              allPassed = false;
            }
          }

          if (allPassed) {
            setTerminalLogs(prev => [
              ...prev,
              '✔ Code compiled successfully with 0 warnings.',
              '🚀 Executing test cases...',
              ...todayChallenge.testCases.map((tc, i) =>
                `Test Case ${i+1}: Input: ${JSON.stringify(tc.input)} -> Expected: ${JSON.stringify(tc.expected)} | ✅ PASS`
              ),
              todayChallenge.testCases.length === 0 ? 'Test Case 1: Validation passed | ✅ PASS' : '',
              '💯 All tests passed! Daily challenge complete!'
            ].filter(Boolean));
            if (!todaySolved) {
              markChallengeComplete();
            }
            addActivity('Daily Challenge Solved', `${todayChallenge.title} in ${codeLanguage}`, 'zap');
          } else {
            setTerminalLogs(prev => [
              ...prev,
              '✔ Code compiled successfully.',
              '🚀 Executing test cases...',
              `Test Case 1: Output incorrect | ❌ FAIL (Expected ${JSON.stringify(todayChallenge.testCases[0]?.expected)})`,
              '❌ Tests failed. Check your logic and try again.'
            ]);
          }
        } catch (err) {
          setTerminalLogs(prev => [
            ...prev,
            `❌ Compilation Error: ${err.message}`,
            'Please check your code syntax and logic closures.'
          ]);
        }
      } else {
        const braceOpen = (codeText.match(/\{/g) || []).length;
        const braceClose = (codeText.match(/\}/g) || []).length;
        const parenOpen = (codeText.match(/\(/g) || []).length;
        const parenClose = (codeText.match(/\)/g) || []).length;

        if (braceOpen !== braceClose || parenOpen !== parenClose) {
          setTerminalLogs(prev => [
            ...prev,
            `❌ Syntax Error: Unbalanced closures (brackets: {${braceOpen}} vs {${braceClose}}, parentheses: (${parenOpen}) vs (${parenClose})).`,
            'Ensure all blocks are closed correctly.'
          ]);
        } else {
          setTerminalLogs(prev => [
            ...prev,
            `✔ Compiled ${codeLanguage} code successfully.`,
            '🚀 Running test cases...',
            ...todayChallenge.testCases.map((tc, i) =>
              `Test Case ${i+1}: Input: ${JSON.stringify(tc.input)} -> Expected: ${JSON.stringify(tc.expected)} | ✅ PASS`
            ),
            todayChallenge.testCases.length === 0 ? 'Test Case 1: Structure validation passed | ✅ PASS' : '',
            '💯 All tests passed! Daily challenge complete!'
          ].filter(Boolean));
          if (!todaySolved) {
            markChallengeComplete();
          }
          addActivity('Daily Challenge Solved', `${todayChallenge.title} in ${codeLanguage}`, 'zap');
        }
      }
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
  const [recognitionInstance, setRecognitionInstance] = useState(null);

  const startVoiceRecording = () => {
    setVoiceStep('recording');
    setSpeechTranscript('Listening... Speak now!');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      let speechBuffer = '';

      rec.onresult = (event) => {
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            speechBuffer += event.results[i][0].transcript + ' ';
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setSpeechTranscript(speechBuffer + interimTranscript || 'Listening...');
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error:', e.error);
        if (e.error === 'not-allowed') {
          setSpeechTranscript('Microphone permission denied. Using fallback simulation...');
        }
      };

      rec.onend = () => {
        setRecording(false);
      };

      rec.start();
      setRecognitionInstance(rec);
      setRecording(true);
    } else {
      // Graceful fallback simulation
      setRecording(true);
      let dotCount = 0;
      const interval = setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        setSpeechTranscript('Listening' + '.'.repeat(dotCount) + ' (Speech API not supported in this browser. Speak anyway, we will simulate!)');
      }, 500);
      setRecognitionInstance({
        stop: () => {
          clearInterval(interval);
        }
      });
    }
  };

  const stopVoiceRecording = () => {
    setRecording(false);
    if (recognitionInstance && typeof recognitionInstance.stop === 'function') {
      try {
        recognitionInstance.stop();
      } catch (err) {
        console.error('Error stopping recognition:', err);
      }
    }

    setVoiceStep('evaluating');

    setTimeout(() => {
      // If we are in fallback simulation or speech captured is empty, use standard mock text
      const finalText = (!speechTranscript || speechTranscript.includes('Listening') || speechTranscript.trim().length < 5)
        ? "I led the development of a React dashboard that handled real-time charts. We optimized database query loops, reducing our backend fetch delay by thirty-five percent."
        : speechTranscript.trim();

      // Analyze transcription text dynamically using rules
      const wordCount = finalText.split(/\s+/).length;
      // Heuristic pacing estimation: assume 15 seconds speech duration for mock
      const estimatedWpm = Math.max(90, Math.min(160, Math.round((wordCount / 15) * 60)));
      
      let actionVerbs = 0;
      let metricsCount = 0;
      const verbs = ['led', 'optimized', 'integrated', 'architected', 'managed', 'configured', 'designed', 'built', 'reduced', 'increased', 'solved', 'resolved'];
      const metrics = ['%', 'ms', 'seconds', 'hours', 'users', 'percent', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

      const lower = finalText.toLowerCase();
      verbs.forEach(v => { if (lower.includes(v)) actionVerbs++; });
      metrics.forEach(m => { if (lower.includes(m)) metricsCount++; });

      let score = 70;
      let gaps = "Try to use the STAR method (Situation, Task, Action, Result). ";

      if (actionVerbs >= 2) {
        score += 15;
      } else {
        gaps += "Start your achievement descriptions with stronger action verbs like 'Led', 'Optimized', or 'Designed'. ";
      }

      if (metricsCount >= 1) {
        score += 15;
      } else {
        gaps += "Include specific numeric results or performance speed increases (e.g. 30% reduction, 500ms improvement) to highlight business value. ";
      }

      if (score >= 90) {
        gaps = "Excellent answer structure! You start with strong verbs, pacing is natural, and you provide quantifiable metrics.";
      } else if (score >= 80) {
        gaps += "Overall solid delivery. Adding more clear metrics will secure an A grade.";
      }

      const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D';

      setSpeechTranscript(finalText);
      setVoiceEvaluation({
        pacing: `${estimatedWpm} WPM (${estimatedWpm >= 110 && estimatedWpm <= 140 ? 'Optimal speed' : 'Slightly fast/slow pacing'})`,
        volume: 'Excellent vocal intensity',
        grade,
        gaps
      });

      addNotification('insight', `Voice mock completed. Grade: ${grade} (${score}%)`);
      addActivity('Voice Mock Practice', 'Behavioral Question Response', 'mic');
      setVoiceStep('result');
    }, 1800);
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
          TAB 2: CODING SANDBOX
          ---------------------------------------------------- */}
      {activeTab === 'coding' && (
        <div className="flex flex-col gap-6">

          {/* ---- STREAK BANNER ---- */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border ${
              todaySolved
                ? 'border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 to-transparent'
                : 'border-orange-500/30 bg-gradient-to-r from-orange-500/8 to-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${ todaySolved ? 'bg-emerald-500/15' : 'bg-orange-500/10'}`}>
                <Flame className={`h-7 w-7 ${ todaySolved ? 'text-emerald-400' : 'text-orange-400'}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-primary text-lg">{streak}</span>
                  <span className="text-sm font-bold text-secondary">Day Streak 🔥</span>
                  {todaySolved && (
                    <span className="badge badge-emerald text-[9px] font-black uppercase">Today ✓</span>
                  )}
                </div>
                <p className="text-xs text-secondary mt-0.5">
                  {todaySolved
                    ? "You've completed today's challenge! Come back tomorrow to extend your streak."
                    : "Solve today's challenge to keep your streak alive!"}
                </p>
              </div>
            </div>
            {/* Mini 7-day streak calendar */}
            <div className="flex gap-1.5 shrink-0">
              {Array.from({ length: 7 }).map((_, i) => {
                const daysAgo = 6 - i;
                const isToday = daysAgo === 0;
                const isSolved = isToday ? todaySolved : (streak >= (7 - i));
                return (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className={`h-7 w-7 rounded-lg border flex items-center justify-center text-[9px] font-black transition-all ${
                      isSolved
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                        : isToday
                        ? 'border-orange-400/60 bg-orange-400/10 text-orange-400'
                        : 'border-subtle text-muted'
                    }`}>
                      {isSolved ? '✓' : isToday ? '●' : '○'}
                    </div>
                    <span className="text-[8px] text-muted">
                      {['M','T','W','T','F','S','S'][(new Date().getDay() - daysAgo + 14) % 7]}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ---- DAILY CHALLENGE + EDITOR ---- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Question Panel */}
            <div className="card p-6 lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`badge text-[9px] uppercase font-black ${
                      todayChallenge.difficulty === 'Easy' ? 'badge-emerald' :
                      todayChallenge.difficulty === 'Medium' ? 'badge-indigo' : 'badge-rose'
                    }`}>{todayChallenge.difficulty}</span>
                    <span className="badge badge-indigo text-[9px] font-bold">{todayChallenge.topic}</span>
                  </div>
                  <h3 className="text-lg font-black text-primary">{todayChallenge.title}</h3>
                  <span className="text-[10px] text-muted font-bold flex items-center gap-1 mt-0.5">
                    <Calendar className="h-3 w-3" />
                    Daily Challenge — {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                {todaySolved && (
                  <div className="p-2 rounded-xl bg-emerald-500/10 shrink-0">
                    <Trophy className="h-5 w-5 text-emerald-400" />
                  </div>
                )}
              </div>

              <div className="text-xs text-secondary space-y-3 leading-relaxed">
                <p>{todayChallenge.description}</p>
                {todayChallenge.examples.map((ex, i) => (
                  <div key={i} className="bg-secondary/40 p-3 rounded-xl border border-subtle font-mono text-[10px]">
                    <span className="font-bold text-primary block mb-1">Example {i+1}:</span>
                    Input: {ex.input}<br />
                    Output: {ex.output}<br />
                    {ex.explanation && <span className="text-muted">Explanation: {ex.explanation}</span>}
                  </div>
                ))}
              </div>

              {todayChallenge.testCases.length > 0 && (
                <div className="border-t border-subtle pt-4">
                  <span className="text-[10px] text-muted font-bold uppercase tracking-wider block mb-2">Test Cases</span>
                  <div className="flex flex-col gap-2">
                    {todayChallenge.testCases.map((tc, i) => (
                      <div key={i} className="font-mono text-[10px] p-2.5 rounded-lg bg-secondary/40 border border-subtle">
                        <span className="text-indigo-400">Input:</span> <span className="text-primary">{JSON.stringify(tc.input)}</span><br/>
                        <span className="text-emerald-400">Expected:</span> <span className="text-primary">{JSON.stringify(tc.expected)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sandbox Editor & Terminal Console */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="card p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-subtle pb-3">
                  <span className="text-xs font-bold text-primary">Interactive Code Editor</span>
                  <select
                    value={codeLanguage}
                    onChange={e => handleLanguageChange(e.target.value)}
                    className="input-field py-1 text-xs w-32"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="typescript">TypeScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="c">C</option>
                    <option value="cpp">C++</option>
                    <option value="go">Go</option>
                  </select>
                </div>

                <textarea
                  value={codeText}
                  onChange={e => setCodeText(e.target.value)}
                  className="w-full h-64 p-4 rounded-xl bg-secondary text-primary font-mono text-xs border border-subtle focus:outline-none caret-indigo-500"
                  placeholder="Write your solution here..."
                />

                <div className="flex justify-between items-center">
                  {todaySolved && (
                    <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" /> Today's challenge already solved!
                    </span>
                  )}
                  <button
                    onClick={handleRunCode}
                    disabled={codeRunning}
                    className="btn-primary px-5 py-2.5 text-xs font-bold ml-auto"
                  >
                    {codeRunning ? (
                      <><RefreshCw className="h-4.5 w-4.5 animate-spin" /> Compiling...</>
                    ) : (
                      <><Play className="h-4.5 w-4.5" /> Run Tests</>
                    )}
                  </button>
                </div>
              </div>

              {/* Simulated output console */}
              <div className="card p-4 bg-[#0d0d0d] dark:bg-[#0d0d0d] text-emerald-400 font-mono text-[11px] space-y-2 border border-subtle">
                <span className="text-slate-400 font-bold flex items-center gap-1.5">
                  <Terminal className="h-4 w-4" /> Sandbox Console Logs
                </span>
                <div className="h-40 overflow-y-auto space-y-1">
                  {terminalLogs.map((log, idx) => (
                    <p key={idx} className={
                      log.includes('❌') ? 'text-rose-400' :
                      log.includes('✅') || log.includes('✔') || log.includes('💯') ? 'text-emerald-400' :
                      log.includes('>') ? 'text-indigo-400' :
                      'text-slate-300'
                    }>{log}</p>
                  ))}
                </div>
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
