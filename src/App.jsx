import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';

// Layout & Overlays
import Layout from './components/layout/Layout';

// Pages
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import ResumePreview from './pages/ResumePreview';
import Dashboard from './pages/Dashboard';
import CareerPrediction from './pages/CareerPrediction';
import JobMatching from './pages/JobMatching';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import LearningRoadmap from './pages/LearningRoadmap';
import ProjectRecommendations from './pages/ProjectRecommendations';
import InterviewReadiness from './pages/InterviewReadiness';
import SalaryPredictor from './pages/SalaryPredictor';
import AICareerCoach from './pages/AICareerCoach';
import InternshipExplorer from './pages/InternshipExplorer';
import CareerProgressTracker from './pages/CareerProgressTracker';
import ProfileSettings from './pages/ProfileSettings';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? children : <Navigate to="/auth" replace />;
};

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Landing page */}
            <Route path="/" element={<Landing />} />

            {/* Login / Register page */}
            <Route path="/auth" element={<Auth />} />

            {/* Shared Resume Page (Public) */}
            <Route path="/resume/share/:username" element={<ResumePreview />} />
            <Route path="/resume/share" element={<ResumePreview />} />

            {/* App console with Sidebar layout */}
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="prediction" element={<CareerPrediction />} />
              <Route path="jobs" element={<JobMatching />} />
              <Route path="resume" element={<ResumeAnalyzer />} />
              <Route path="skill-gap" element={<SkillGapAnalysis />} />
              <Route path="roadmap" element={<LearningRoadmap />} />
              <Route path="projects" element={<ProjectRecommendations />} />
              <Route path="interview" element={<InterviewReadiness />} />
              <Route path="salary" element={<SalaryPredictor />} />
              <Route path="coach" element={<AICareerCoach />} />
              <Route path="internships" element={<InternshipExplorer />} />
              <Route path="tracker" element={<CareerProgressTracker />} />
              <Route path="settings" element={<ProfileSettings />} />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}
