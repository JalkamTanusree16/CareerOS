import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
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
  GraduationCap,
  Trophy,
  Star,
  Check
} from 'lucide-react';
import { testimonials, features } from '../data/mockData';

const iconMap = {
  Brain: Brain,
  Search: Search,
  FileText: FileText,
  Zap: Zap,
  Map: Map,
  Code: Code,
  Mic: Mic,
  DollarSign: DollarSign,
  MessageSquare: MessageSquare,
  GraduationCap: GraduationCap,
  Trophy: Trophy,
  TrendingUp: TrendingUp,
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-primary overflow-x-hidden relative noise">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 h-[600px] w-[600px] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="relative z-10 mx-auto max-w-7xl px-6 py-6 flex justify-between items-center border-b border-subtle bg-secondary/20 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-bold text-xl shadow-lg">
            C
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              CareerOS
            </span>
            <span className="text-[10px] text-muted uppercase tracking-wider block font-semibold leading-none">
              AI Career Intel
            </span>
          </div>
        </div>
        <Link to="/dashboard" className="btn-primary">
          <span>Enter App</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/5 px-3 py-1 text-xs font-semibold text-indigo-400 mb-6 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>Next-Gen Career Intelligence</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl text-primary leading-tight">
            Your AI Career Mentor for <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Smarter Career Decisions
            </span>
          </h1>

          <p className="mt-6 text-base md:text-xl text-secondary max-w-2xl leading-relaxed">
            Predict your ideal role, analyze your resume, discover skill gaps, generate learning roadmaps, and find jobs that truly match your profile.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link to="/dashboard" className="btn-primary text-base px-8 py-3.5 rounded-xl shadow-xl shadow-indigo-500/20">
              Get Started
            </Link>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-base px-8 py-3.5 rounded-xl"
            >
              Watch Demo
            </a>
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-12 border-y border-subtle my-8 bg-secondary/10 backdrop-blur-sm rounded-3xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-extrabold text-primary">10,000+</p>
            <p className="text-xs md:text-sm text-secondary mt-1">Career Analyses</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold text-indigo-400">5,000+</p>
            <p className="text-xs md:text-sm text-secondary mt-1">Job Matches</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold text-cyan-400">95%</p>
            <p className="text-xs md:text-sm text-secondary mt-1">Recommendation Accuracy</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-extrabold text-purple-400">100+</p>
            <p className="text-xs md:text-sm text-secondary mt-1">Career Paths</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">All-in-One Career Accelerator</h2>
          <p className="text-secondary mt-3">Leverage state-of-the-art AI agents to drive your professional development, resumes, and interview skills.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = iconMap[feat.icon] || Brain;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="card p-6 flex flex-col items-start gap-4 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-primary">{feat.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{feat.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20 border-t border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Loved by Tech Professionals</h2>
          <p className="text-secondary mt-3">See how developers, managers, and students leverage CareerOS to jumpstart their career trajectories.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="card p-6 flex flex-col justify-between gap-6 bg-secondary/30">
              <div className="flex flex-col gap-3">
                <div className="flex gap-1">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-secondary italic leading-relaxed">"{test.text}"</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-primary">{test.name}</h4>
                  <span className="text-[10px] text-indigo-400 font-semibold">{test.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20 border-t border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Simple, Flexible Pricing</h2>
          <p className="text-secondary mt-3">Unlock full access to AI recommendations, resume checks, and interview coaches.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="card p-8 flex flex-col justify-between border-subtle relative bg-secondary/10">
            <div>
              <h3 className="font-bold text-lg text-primary">Free Tier</h3>
              <p className="text-xs text-secondary mt-1">Great for exploring predictions</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-primary">₹0</span>
                <span className="text-xs text-secondary"> / month</span>
              </div>
              <ul className="flex flex-col gap-3 text-xs text-secondary">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> 3 AI Predictions / month</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Basic Job Matching</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Resume Analyzer (1 upload)</li>
              </ul>
            </div>
            <Link to="/dashboard" className="btn-secondary text-center justify-center mt-8 text-xs font-semibold">
              Get Started Free
            </Link>
          </div>

          {/* Premium Tier */}
          <div className="card p-8 flex flex-col justify-between border-indigo-500/50 glow-border relative bg-indigo-500/5">
            <div className="absolute top-0 right-6 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
              Most Popular
            </div>
            <div>
              <h3 className="font-bold text-lg text-primary">Pro Plan</h3>
              <p className="text-xs text-indigo-300 mt-1">For active job seekers</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-primary">₹999</span>
                <span className="text-xs text-secondary"> / month</span>
              </div>
              <ul className="flex flex-col gap-3 text-xs text-secondary">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Unlimited predictions</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Deep Resume ATS Analyzer</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Interactive Learning Roadmaps</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> AI Coach chat support</li>
              </ul>
            </div>
            <Link to="/dashboard" className="btn-primary text-center justify-center mt-8 text-xs font-semibold">
              Upgrade to Pro
            </Link>
          </div>

          {/* Elite Tier */}
          <div className="card p-8 flex flex-col justify-between border-subtle bg-secondary/10">
            <div>
              <h3 className="font-bold text-lg text-primary">Enterprise</h3>
              <p className="text-xs text-secondary mt-1">For bootcamps & universities</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-primary">Custom</span>
              </div>
              <ul className="flex flex-col gap-3 text-xs text-secondary">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Custom API Access</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Dedicated AI Instance</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Full student progress reports</li>
              </ul>
            </div>
            <a href="mailto:sales@career-os.ai" className="btn-secondary text-center justify-center mt-8 text-xs font-semibold">
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-subtle bg-secondary/30 px-6 py-12 text-center text-xs text-muted">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-500 text-white font-bold text-sm">
              C
            </div>
            <span className="font-semibold text-primary">CareerOS AI</span>
          </div>
          <div className="flex gap-6">
            <a href="/terms" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/security" className="hover:text-primary transition-colors">Security</a>
          </div>
          <p>© {new Date().getFullYear()} CareerOS AI Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
