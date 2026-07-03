import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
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
import { landingAPI } from '../services/api';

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
  Briefcase: GraduationCap,
  Trophy: Trophy,
  TrendingUp: TrendingUp,
};

export default function Landing() {
  const { data: features = [], isLoading: loadingFeatures } = useQuery({
    queryKey: ['landingFeatures'],
    queryFn: () => landingAPI.getFeatures().then(r => r.data),
    staleTime: 1000 * 60 * 60,
  });

  const { data: testimonials = [], isLoading: loadingTestimonials } = useQuery({
    queryKey: ['landingTestimonials'],
    queryFn: () => landingAPI.getTestimonials().then(r => r.data),
    staleTime: 1000 * 60 * 60,
  });

  return (
    <div className="min-h-screen bg-primary noise relative overflow-hidden flex flex-col justify-between">
      {/* Background radial effects */}
      <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none"></div>

      {/* Header Navigation */}
      <header className="relative z-10 mx-auto max-w-7xl w-full px-6 py-6 flex justify-between items-center border-b border-subtle">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-lg">
            C
          </div>
          <span className="font-black text-xl text-primary tracking-tight">CareerOS</span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link to="/auth" className="text-xs font-bold text-secondary hover:text-primary transition-colors">
            Sign In
          </Link>
          <Link
            to="/auth"
            className="btn-primary py-2 px-4 rounded-xl text-xs font-bold shadow-md shadow-indigo-500/10"
          >
            Start for Free
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 pt-20 pb-16 text-center flex-1 flex flex-col justify-center items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-3 py-1 text-[11px] font-semibold text-indigo-400"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Powered by Advanced Agentic AI
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-primary leading-tight max-w-4xl"
        >
          Your AI-Powered{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Career Accelerator
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-base md:text-lg text-secondary leading-relaxed max-w-2xl"
        >
          Optimize your resume, prepare for mock technical interviews, map custom learning roadmaps, and match with ideal jobs using agentic AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-4"
        >
          <Link
            to="/auth"
            className="btn-primary text-base px-8 py-3.5 rounded-xl shadow-lg shadow-indigo-500/20 w-full sm:w-auto justify-center"
          >
            <span>Launch AI Engine</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-base px-8 py-3.5 rounded-xl w-full sm:w-auto justify-center"
          >
            Watch Demo
          </a>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="relative z-10 mx-auto max-w-6xl w-full px-6 py-12 border-y border-subtle my-8 bg-secondary/10 backdrop-blur-sm rounded-3xl">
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
      <section className="relative z-10 mx-auto max-w-7xl w-full px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">All-in-One Career Accelerator</h2>
          <p className="text-secondary mt-3">Leverage state-of-the-art AI agents to drive your professional development, resumes, and interview skills.</p>
        </div>

        {loadingFeatures ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="card p-6 h-40 animate-pulse bg-secondary/40" />)}
          </div>
        ) : (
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
        )}
      </section>

      {/* Testimonials */}
      <section className="relative z-10 mx-auto max-w-7xl w-full px-6 py-20 border-t border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Loved by Tech Professionals</h2>
          <p className="text-secondary mt-3">See how developers, managers, and students leverage CareerOS to jumpstart their career trajectories.</p>
        </div>

        {loadingTestimonials ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => <div key={i} className="card p-6 h-40 animate-pulse bg-secondary/40" />)}
          </div>
        ) : (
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
        )}
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 mx-auto max-w-7xl w-full px-6 py-20 border-t border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Simple, Flexible Pricing</h2>
          <p className="text-secondary mt-3">Unlock full access to AI recommendations, resume checks, and interview coaches.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <div className="card p-8 flex flex-col gap-6 relative overflow-hidden bg-secondary/10">
            <div>
              <h3 className="font-bold text-lg text-primary">Free Tier</h3>
              <p className="text-xs text-secondary mt-1">Get started with standard insights</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-black text-primary">₹0</span>
              <span className="text-xs text-secondary ml-1">/ month</span>
            </div>
            <ul className="space-y-3 text-xs text-secondary border-t border-subtle pt-6 flex-1">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                3 AI Career Analyses / Mo
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                Standard Job Search Matched Index
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                Standard Roadmaps & Projects Checklist
              </li>
            </ul>
            <Link to="/auth" className="btn-secondary py-3 justify-center text-sm font-bold">
              Sign Up Free
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="card p-8 flex flex-col gap-6 relative overflow-hidden border-indigo-500/50 bg-indigo-500/5 shadow-xl shadow-indigo-500/5">
            <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-wider py-1 px-3 rounded-bl-xl">
              Recommended
            </div>
            <div>
              <h3 className="font-bold text-lg text-primary">Pro Tier</h3>
              <p className="text-xs text-secondary mt-1">Accelerate career path optimization</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-black text-indigo-400">₹999</span>
              <span className="text-xs text-secondary ml-1">/ month</span>
            </div>
            <ul className="space-y-3 text-xs text-secondary border-t border-subtle pt-6 flex-1">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-indigo-400" />
                Unlimited AI Analyses & Predictions
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-indigo-400" />
                Deep Gap Analysis & Priority Matched Index
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-indigo-400" />
                Unlimited Resume Scans & Suggestions
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-indigo-400" />
                AI Interview Prep Simulator
              </li>
            </ul>
            <Link to="/auth" className="btn-primary py-3 justify-center text-sm font-bold">
              Buy Pro Plan
            </Link>
          </div>

          {/* Enterprise Tier */}
          <div className="card p-8 flex flex-col gap-6 relative overflow-hidden bg-secondary/10">
            <div>
              <h3 className="font-bold text-lg text-primary">Enterprise</h3>
              <p className="text-xs text-secondary mt-1">Custom designs for universities</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-black text-primary">Contact</span>
              <span className="text-xs text-secondary ml-1">sales</span>
            </div>
            <ul className="space-y-3 text-xs text-secondary border-t border-subtle pt-6 flex-1">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                Bulk Student Assessments Analytics
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                API integrations & LMS syncing
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-400" />
                SLA guarantees & dedicated support
              </li>
            </ul>
            <a href="mailto:sales@careeros.ai" className="btn-secondary py-3 justify-center text-sm font-bold">
              Email Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-subtle bg-secondary/20 py-8 text-center text-xs text-muted">
        <p>&copy; {new Date().getFullYear()} CareerOS AI Accelerator. All rights reserved.</p>
      </footer>
    </div>
  );
}
