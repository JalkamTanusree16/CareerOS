// =============================================
// MOCK DATA — CareerOS
// =============================================

export const user = {
  name: 'Alex Johnson',
  title: 'Full Stack Developer',
  avatar: null,
  level: 'Rising Star',
  xp: 3420,
  nextLevelXp: 5000,
  streak: 14,
  careerScore: 82,
  atsScore: 74,
  jobMatchPct: 68,
  interviewScore: 71,
  skills: ['React', 'Node.js', 'Python', 'MongoDB', 'TypeScript', 'AWS', 'Docker', 'GraphQL'],
  certifications: ['AWS Cloud Practitioner', 'Meta Frontend Developer'],
  education: { degree: 'B.Tech Computer Science', college: 'IIT Bombay', cgpa: 8.4, year: '2024' },
};

export const skillGrowthData = [
  { month: 'Jan', score: 45 },
  { month: 'Feb', score: 52 },
  { month: 'Mar', score: 58 },
  { month: 'Apr', score: 65 },
  { month: 'May', score: 71 },
  { month: 'Jun', score: 78 },
  { month: 'Jul', score: 82 },
];

export const weeklyLearningData = [
  { day: 'Mon', hours: 2 },
  { day: 'Tue', hours: 3.5 },
  { day: 'Wed', hours: 1 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 2.5 },
  { day: 'Sat', hours: 5 },
  { day: 'Sun', hours: 1.5 },
];

export const jobMatchData = [
  { name: 'Strong Match', value: 35, color: '#6366f1' },
  { name: 'Good Match', value: 40, color: '#06b6d4' },
  { name: 'Partial Match', value: 25, color: '#8b5cf6' },
];

export const careerProgressData = [
  { month: 'Jan', skills: 6, projects: 2, certs: 0 },
  { month: 'Feb', skills: 7, projects: 3, certs: 1 },
  { month: 'Mar', skills: 8, projects: 3, certs: 1 },
  { month: 'Apr', skills: 10, projects: 4, certs: 1 },
  { month: 'May', skills: 11, projects: 5, certs: 2 },
  { month: 'Jun', skills: 13, projects: 6, certs: 2 },
];

export const jobs = [
  {
    id: 1,
    company: 'Google',
    logo: 'G',
    logoColor: '#4285F4',
    role: 'Senior Frontend Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: '3-5 years',
    salary: '₹30-45 LPA',
    match: 92,
    postedDays: 2,
    tags: ['React', 'TypeScript', 'GraphQL'],
    missingSkills: ['Go', 'Kubernetes'],
    strengths: ['React', 'TypeScript', 'Node.js'],
    description: 'Build user-facing features for Google Search and related products.',
    responsibilities: [
      'Develop scalable frontend components using React and TypeScript',
      'Collaborate with design and backend teams',
      'Lead code reviews and mentor junior engineers',
      'Optimize application performance',
    ],
    required: ['React', 'TypeScript', 'GraphQL', 'Go', 'Kubernetes', 'Testing'],
  },
  {
    id: 2,
    company: 'Microsoft',
    logo: 'M',
    logoColor: '#00A4EF',
    role: 'Full Stack Developer',
    location: 'Hyderabad, India',
    type: 'Full-time',
    remote: 'Remote',
    experience: '2-4 years',
    salary: '₹25-35 LPA',
    match: 87,
    postedDays: 5,
    tags: ['React', 'Azure', 'C#'],
    missingSkills: ['C#', 'Azure DevOps'],
    strengths: ['React', 'TypeScript', 'Docker'],
    description: 'Work on Microsoft 365 platform features serving millions of users.',
    responsibilities: [
      'Build and maintain full-stack features for Microsoft 365',
      'Work with Azure cloud services',
      'Write unit and integration tests',
      'Participate in agile sprints',
    ],
    required: ['React', 'C#', 'Azure', 'SQL', 'DevOps'],
  },
  {
    id: 3,
    company: 'Flipkart',
    logo: 'F',
    logoColor: '#F8711D',
    role: 'Software Development Engineer II',
    location: 'Bangalore, India',
    type: 'Full-time',
    remote: 'Onsite',
    experience: '2-5 years',
    salary: '₹22-32 LPA',
    match: 81,
    postedDays: 3,
    tags: ['React', 'Java', 'Kafka'],
    missingSkills: ['Java', 'Kafka', 'Spring Boot'],
    strengths: ['React', 'Python', 'MongoDB'],
    description: 'Drive product development for Flipkart\'s e-commerce platform.',
    responsibilities: [
      'Design and implement high-performance microservices',
      'Scale systems to handle millions of transactions',
      'Own end-to-end feature delivery',
    ],
    required: ['Java', 'React', 'Kafka', 'Spring Boot', 'MySQL'],
  },
  {
    id: 4,
    company: 'Razorpay',
    logo: 'R',
    logoColor: '#2EB8E6',
    role: 'Frontend Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: '1-3 years',
    salary: '₹18-28 LPA',
    match: 89,
    postedDays: 1,
    tags: ['React', 'Node.js', 'AWS'],
    missingSkills: ['Payments Domain', 'Redis'],
    strengths: ['React', 'Node.js', 'AWS', 'TypeScript'],
    description: 'Build payment products used by 8 million+ businesses.',
    responsibilities: [
      'Develop payment UI flows with high reliability',
      'Work on SDK and API integrations',
      'Maintain 99.99% uptime on critical payment flows',
    ],
    required: ['React', 'Node.js', 'AWS', 'Redis', 'TypeScript'],
  },
  {
    id: 5,
    company: 'Swiggy',
    logo: 'S',
    logoColor: '#FC8019',
    role: 'React Native Developer',
    location: 'Bangalore, India',
    type: 'Full-time',
    remote: 'Hybrid',
    experience: '1-3 years',
    salary: '₹16-24 LPA',
    match: 72,
    postedDays: 7,
    tags: ['React Native', 'JavaScript', 'iOS'],
    missingSkills: ['React Native', 'iOS', 'Swift'],
    strengths: ['JavaScript', 'React', 'Node.js'],
    description: 'Build and improve the Swiggy consumer and delivery partner apps.',
    responsibilities: [
      'Develop cross-platform mobile features',
      'Optimize app performance for low-end devices',
      'A/B test new features',
    ],
    required: ['React Native', 'JavaScript', 'iOS/Android', 'Redux'],
  },
  {
    id: 6,
    company: 'CRED',
    logo: 'C',
    logoColor: '#1C1C2E',
    role: 'Backend Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    remote: 'Onsite',
    experience: '2-4 years',
    salary: '₹20-30 LPA',
    match: 65,
    postedDays: 10,
    tags: ['Python', 'Django', 'Postgres'],
    missingSkills: ['Django', 'Postgres', 'Celery'],
    strengths: ['Python', 'MongoDB', 'Docker'],
    description: 'Build backend systems for CRED\'s fintech platform.',
    responsibilities: [
      'Design REST APIs at scale',
      'Build data pipelines',
      'Work with payments and lending products',
    ],
    required: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Celery'],
  },
];

export const internships = [
  {
    id: 1, company: 'Google', role: 'SWE Intern', stipend: '₹2L/month', duration: '3 months',
    match: 88, domain: 'Software', remote: false, paid: true, location: 'Bangalore',
    logo: 'G', logoColor: '#4285F4', tags: ['React', 'Python', 'GCP'],
  },
  {
    id: 2, company: 'Microsoft', role: 'Azure Cloud Intern', stipend: '₹1.5L/month', duration: '6 months',
    match: 82, domain: 'Cloud', remote: true, paid: true, location: 'Remote',
    logo: 'M', logoColor: '#00A4EF', tags: ['Azure', 'TypeScript', 'C#'],
  },
  {
    id: 3, company: 'Razorpay', role: 'Frontend Intern', stipend: '₹80K/month', duration: '3 months',
    match: 90, domain: 'Fintech', remote: false, paid: true, location: 'Bangalore',
    logo: 'R', logoColor: '#2EB8E6', tags: ['React', 'Node.js'],
  },
  {
    id: 4, company: 'Notion', role: 'Product Engineering Intern', stipend: '$5K/month', duration: '3 months',
    match: 79, domain: 'Productivity', remote: true, paid: true, location: 'Remote',
    logo: 'N', logoColor: '#000000', tags: ['React', 'TypeScript', 'Postgres'],
  },
  {
    id: 5, company: 'Groww', role: 'Data Science Intern', stipend: '₹60K/month', duration: '6 months',
    match: 65, domain: 'Fintech', remote: false, paid: true, location: 'Bangalore',
    logo: 'G', logoColor: '#00D09C', tags: ['Python', 'ML', 'Pandas'],
  },
  {
    id: 6, company: 'Open Source', role: 'GSoC Contributor', stipend: '$3K total', duration: '4 months',
    match: 85, domain: 'Open Source', remote: true, paid: true, location: 'Remote',
    logo: 'O', logoColor: '#EA4335', tags: ['JavaScript', 'Python'],
  },
  {
    id: 7, company: 'OpenAI', role: 'AI Research Intern', stipend: '$6K/month', duration: '6 months',
    match: 91, domain: 'AI_ML', remote: true, paid: true, location: 'Remote',
    logo: 'O', logoColor: '#000000', tags: ['PyTorch', 'Transformers', 'Python'],
  },
  {
    id: 8, company: 'Meta', role: 'ML Engineering Intern', stipend: '₹2.5L/month', duration: '3 months',
    match: 86, domain: 'AI_ML', remote: false, paid: true, location: 'Bangalore',
    logo: 'M', logoColor: '#1877F2', tags: ['Python', 'PyTorch', 'C++'],
  },
  {
    id: 9, company: 'Uber', role: 'Data Analyst Intern', stipend: '₹1.2L/month', duration: '6 months',
    match: 84, domain: 'Data_Science', remote: false, paid: true, location: 'Hyderabad',
    logo: 'U', logoColor: '#000000', tags: ['SQL', 'Python', 'Tableau'],
  },
  {
    id: 10, company: 'Stripe', role: 'Product Management Intern', stipend: '$7K/month', duration: '3 months',
    match: 80, domain: 'Product_Management', remote: true, paid: true, location: 'Remote',
    logo: 'S', logoColor: '#635BFF', tags: ['Product Strategy', 'SQL', 'Analytics'],
  },
  {
    id: 11, company: 'CrowdStrike', role: 'Cybersecurity Intern', stipend: '₹1L/month', duration: '6 months',
    match: 83, domain: 'Cybersecurity', remote: false, paid: true, location: 'Pune',
    logo: 'C', logoColor: '#CC0000', tags: ['Network Security', 'Linux', 'Python'],
  },
  {
    id: 12, company: 'Figma', role: 'Product Design Intern', stipend: '$5.5K/month', duration: '3 months',
    match: 87, domain: 'UI_UX', remote: true, paid: true, location: 'Remote',
    logo: 'F', logoColor: '#F24E1E', tags: ['Figma', 'UI Design', 'Prototyping'],
  },
  {
    id: 13, company: 'Airbnb', role: 'Growth Marketing Intern', stipend: '$4.5K/month', duration: '3 months',
    match: 82, domain: 'Marketing', remote: true, paid: true, location: 'Remote',
    logo: 'A', logoColor: '#FF5A5F', tags: ['SEO', 'Google Analytics', 'SQL'],
  },
];

export const projects = {
  beginner: [
    { id: 1, title: 'Personal Portfolio Website', difficulty: 'Beginner', stack: ['HTML', 'CSS', 'JavaScript'], skills: ['Web Design', 'Responsive Layout'], duration: '1-2 weeks', impact: 72, description: 'Create a professional portfolio showcasing your work and skills.' },
    { id: 2, title: 'Weather Dashboard', difficulty: 'Beginner', stack: ['React', 'OpenWeather API'], skills: ['React Hooks', 'API Integration', 'State Management'], duration: '1 week', impact: 68, description: 'Build a real-time weather app with location search.' },
    { id: 3, title: 'Expense Tracker', difficulty: 'Beginner', stack: ['React', 'localStorage'], skills: ['CRUD', 'Data Visualization', 'React'], duration: '1-2 weeks', impact: 65, description: 'Track income and expenses with category filtering and charts.' },
    { id: 4, title: 'Quiz App', difficulty: 'Beginner', stack: ['React', 'Open Trivia API'], skills: ['API Calls', 'State Management', 'Timer'], duration: '1 week', impact: 60, description: 'A quiz app with categories, timers, and score tracking.' },
  ],
  intermediate: [
    { id: 5, title: 'Full-Stack E-Commerce', difficulty: 'Intermediate', stack: ['React', 'Node.js', 'MongoDB', 'Stripe'], skills: ['REST APIs', 'Auth', 'Payment Integration', 'Database Design'], duration: '4-6 weeks', impact: 92, description: 'Complete online store with cart, auth, payments, and admin dashboard.' },
    { id: 6, title: 'Real-Time Chat App', difficulty: 'Intermediate', stack: ['React', 'Socket.io', 'Node.js', 'Redis'], skills: ['WebSockets', 'Real-time', 'Session Management'], duration: '3-4 weeks', impact: 88, description: 'Chat application with rooms, direct messages, and file sharing.' },
    { id: 7, title: 'Job Board Platform', difficulty: 'Intermediate', stack: ['React', 'Node.js', 'PostgreSQL', 'AWS S3'], skills: ['Full Stack', 'Search & Filter', 'File Upload'], duration: '4-5 weeks', impact: 85, description: 'Job posting and application platform with search, filters, and notifications.' },
    { id: 8, title: 'AI Content Generator', difficulty: 'Intermediate', stack: ['React', 'Python', 'FastAPI', 'OpenAI'], skills: ['AI APIs', 'Python Backend', 'Prompt Engineering'], duration: '2-3 weeks', impact: 90, description: 'Generate blog posts, emails, and marketing copy using GPT.' },
  ],
  advanced: [
    { id: 9, title: 'Distributed Task Queue', difficulty: 'Advanced', stack: ['Python', 'Celery', 'RabbitMQ', 'Docker', 'K8s'], skills: ['Distributed Systems', 'Message Queues', 'Container Orchestration'], duration: '6-8 weeks', impact: 97, description: 'Build a Celery-like distributed task processing system from scratch.' },
    { id: 10, title: 'ML Model Deployment Platform', difficulty: 'Advanced', stack: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'MLflow'], skills: ['MLOps', 'Model Serving', 'CI/CD', 'Monitoring'], duration: '8-10 weeks', impact: 96, description: 'Platform for training, versioning, and serving ML models at scale.' },
    { id: 11, title: 'GraphQL API Gateway', difficulty: 'Advanced', stack: ['Node.js', 'GraphQL', 'Redis', 'PostgreSQL'], skills: ['GraphQL', 'API Design', 'Caching', 'Performance'], duration: '5-6 weeks', impact: 93, description: 'Federation-ready GraphQL gateway with caching, auth, and rate limiting.' },
    { id: 12, title: 'Real-time Collaborative Editor', difficulty: 'Advanced', stack: ['React', 'Socket.io', 'CRDT', 'Node.js'], skills: ['CRDTs', 'Conflict Resolution', 'WebSockets', 'Real-time'], duration: '8-10 weeks', impact: 98, description: 'Google Docs-like collaborative text editor with conflict-free editing.' },
  ],
};

export const roadmapData = [
  {
    month: 1, title: 'Foundations',
    topics: ['JavaScript ES6+', 'TypeScript Basics', 'React Fundamentals'],
    courses: ['The Complete JavaScript Course (Udemy)', 'TypeScript: The Complete Developer Guide'],
    tasks: ['Build 3 JS mini-projects', 'TypeScript exercises on LeetCode', 'Complete React tutorial'],
    projects: ['Todo App in TypeScript', 'React Counter with TypeScript'],
    status: 'completed',
  },
  {
    month: 2, title: 'Advanced Frontend',
    topics: ['React Advanced Patterns', 'State Management (Redux/Zustand)', 'React Query'],
    courses: ['React — The Complete Guide (Udemy)', 'Redux Toolkit Crash Course'],
    tasks: ['Build 2 React apps', 'Contribute to open source', 'Write 5 LeetCode solutions'],
    projects: ['Full CRUD App with Redux', 'API-integrated Dashboard'],
    status: 'completed',
  },
  {
    month: 3, title: 'Backend & APIs',
    topics: ['Node.js & Express', 'REST API Design', 'Database (MongoDB + PostgreSQL)'],
    courses: ['Node.js — The Complete Guide', 'SQL & PostgreSQL Masterclass'],
    tasks: ['Build 2 REST APIs', 'Design database schemas', 'API security basics'],
    projects: ['Blog API with Auth', 'Full-Stack React + Node App'],
    status: 'in-progress',
  },
  {
    month: 4, title: 'Cloud & DevOps',
    topics: ['AWS Core Services', 'Docker & Containers', 'CI/CD Pipelines'],
    courses: ['AWS Certified Developer Associate', 'Docker and Kubernetes Bootcamp'],
    tasks: ['Deploy app to AWS', 'Dockerize existing projects', 'Setup GitHub Actions'],
    projects: ['Dockerized Node API on EC2', 'CI/CD Pipeline Setup'],
    status: 'not-started',
  },
  {
    month: 5, title: 'System Design',
    topics: ['Scalability Principles', 'Caching Strategies', 'Message Queues', 'Load Balancing'],
    courses: ['Grokking System Design', 'Distributed Systems Concepts'],
    tasks: ['Study 10 system design problems', 'Mock design interviews', 'Read System Design Primer'],
    projects: ['Design Twitter Clone (docs)', 'Design URL Shortener'],
    status: 'not-started',
  },
  {
    month: 6, title: 'Interview & Launch',
    topics: ['DSA Review', 'Behavioral Interview Prep', 'Negotiation Skills'],
    courses: ['Blind 75 LeetCode', 'Interview Prep Masterclass'],
    tasks: ['Solve 50 LeetCode problems', '10 mock interviews', 'Portfolio review'],
    projects: ['Final Capstone Project', 'Open Source Contribution'],
    status: 'not-started',
  },
];

export const skillRadarData = [
  { skill: 'JavaScript', current: 85, required: 90 },
  { skill: 'React', current: 80, required: 85 },
  { skill: 'Node.js', current: 70, required: 80 },
  { skill: 'System Design', current: 45, required: 75 },
  { skill: 'DSA', current: 55, required: 80 },
  { skill: 'DevOps', current: 40, required: 65 },
];

export const achievements = [
  { id: 1, title: 'First Step', description: 'Completed profile setup', icon: '🚀', earned: true },
  { id: 2, title: 'Skill Master', description: 'Added 10+ skills', icon: '⚡', earned: true },
  { id: 3, title: 'Resume Pro', description: 'Achieved 80+ ATS score', icon: '📄', earned: false },
  { id: 4, title: 'Job Hunter', description: 'Applied to 10+ jobs', icon: '🎯', earned: true },
  { id: 5, title: 'Learner', description: 'Completed first course', icon: '📚', earned: true },
  { id: 6, title: 'Streak King', description: 'Maintained 30-day streak', icon: '🔥', earned: false },
  { id: 7, title: 'Project Builder', description: 'Completed 5 projects', icon: '🏗️', earned: true },
  { id: 8, title: 'Interview Ready', description: 'Scored 90+ in mock interview', icon: '🎙️', earned: false },
];

export const notifications = [
  { id: 1, type: 'match', text: 'New job match: Senior Frontend @ Google (92%)', time: '2m ago', read: false },
  { id: 2, type: 'insight', text: 'Your resume ATS score improved by 8 points', time: '1h ago', read: false },
  { id: 3, type: 'reminder', text: 'You have a mock interview scheduled tomorrow', time: '3h ago', read: true },
  { id: 4, type: 'achievement', text: 'Achievement unlocked: Job Hunter 🎯', time: '1d ago', read: true },
  { id: 5, type: 'tip', text: 'Add Docker to your resume to improve matches by 15%', time: '2d ago', read: true },
];

export const activityFeed = [
  { id: 1, action: 'Analyzed resume', detail: 'ATS Score: 74/100', time: '2h ago', icon: 'file' },
  { id: 2, action: 'Applied to job', detail: 'Frontend Engineer @ Razorpay', time: '5h ago', icon: 'briefcase' },
  { id: 3, action: 'Completed module', detail: 'React Advanced Patterns', time: '1d ago', icon: 'check' },
  { id: 4, action: 'Skill gap analyzed', detail: 'Target: Senior Frontend', time: '2d ago', icon: 'zap' },
  { id: 5, action: 'Mock interview', detail: 'Score: 78/100', time: '3d ago', icon: 'mic' },
];

export const salaryData = {
  roles: ['Junior Developer', 'Mid Developer', 'Senior Developer', 'Lead Engineer', 'Principal Engineer'],
  bangalore: [8, 18, 32, 48, 65],
  mumbai: [7, 16, 28, 42, 58],
  hyderabad: [7, 15, 27, 40, 55],
  remote: [10, 22, 38, 55, 72],
};

export const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'SDE @ Amazon',
    avatar: 'PS',
    rating: 5,
    text: 'CareerOS completely transformed my job search. The AI coach guided me through every step, and I landed my dream role at Amazon within 3 months!',
    company: 'Amazon',
  },
  {
    name: 'Rahul Mehta',
    role: 'Frontend Engineer @ Google',
    avatar: 'RM',
    rating: 5,
    text: 'The skill gap analysis was a game-changer. It showed me exactly what I was missing for top tech roles, and the learning roadmap got me there fast.',
    company: 'Google',
  },
  {
    name: 'Ananya Singh',
    role: 'Data Scientist @ Netflix',
    avatar: 'AS',
    rating: 5,
    text: 'The resume analyzer pushed my ATS score from 52 to 89. I started getting callbacks from top companies immediately after implementing the suggestions.',
    company: 'Netflix',
  },
  {
    name: 'Vikram Nair',
    role: 'Product Manager @ Flipkart',
    avatar: 'VN',
    rating: 5,
    text: 'The career prediction tool accurately predicted my transition from engineering to product management. The roadmap it generated was incredibly detailed.',
    company: 'Flipkart',
  },
];

export const features = [
  { icon: 'Brain', title: 'AI Career Prediction', description: 'Get your ideal role predicted with 95% accuracy using AI analysis of your profile.', color: 'indigo' },
  { icon: 'Search', title: 'Smart Job Matching', description: 'Match with jobs that fit your exact skill set. See match percentages and gaps instantly.', color: 'cyan' },
  { icon: 'FileText', title: 'Resume Analyzer', description: 'ATS-optimize your resume. Get detailed feedback on keywords, structure, and impact.', color: 'purple' },
  { icon: 'Zap', title: 'Skill Gap Analysis', description: 'Visualize the gap between your current skills and your target role requirements.', color: 'amber' },
  { icon: 'Map', title: 'Learning Roadmap', description: 'Get a personalized 6-month roadmap with courses, projects, and milestones.', color: 'emerald' },
  { icon: 'Code', title: 'Project Recommendations', description: 'Build resume-worthy projects tailored to your target role and current skill level.', color: 'indigo' },
  { icon: 'Mic', title: 'Interview Readiness', description: 'Assess your interview readiness across technical, aptitude, and communication domains.', color: 'rose' },
  { icon: 'DollarSign', title: 'Salary Predictor', description: 'Benchmark your salary against market data based on your skills and location.', color: 'cyan' },
  { icon: 'MessageSquare', title: 'AI Career Coach', description: '24/7 AI assistant for career guidance, resume tips, and interview preparation.', color: 'purple' },
  { icon: 'Briefcase', title: 'Internship Explorer', description: 'Discover internships with match scores tailored to your profile.', color: 'amber' },
  { icon: 'Trophy', title: 'Progress Tracker', description: 'Gamified career tracking with XP, achievements, streaks, and leaderboards.', color: 'emerald' },
  { icon: 'TrendingUp', title: 'Career Analytics', description: 'Deep insights into industry trends, skill demand, and career trajectories.', color: 'rose' },
];

export const careerPredictions = {
  'React': { role: 'Senior Frontend Engineer', confidence: 91, alt: ['Full Stack Developer', 'React Native Developer', 'UI Architect'], demand: 'Very High', salary: '₹18-35 LPA' },
  'Python': { role: 'Data Scientist', confidence: 87, alt: ['ML Engineer', 'Backend Developer', 'AI Researcher'], demand: 'Extremely High', salary: '₹15-40 LPA' },
  'Java': { role: 'Backend Engineer', confidence: 84, alt: ['Android Developer', 'Spring Boot Developer', 'SDE II'], demand: 'High', salary: '₹12-28 LPA' },
  'default': { role: 'Full Stack Developer', confidence: 78, alt: ['Backend Developer', 'Frontend Engineer', 'DevOps Engineer'], demand: 'High', salary: '₹10-25 LPA' },
};

export const chatSuggestedPrompts = [
  "What skills should I learn to become a Senior Frontend Engineer?",
  "Review my resume and suggest improvements",
  "How do I negotiate my salary offer?",
  "Prepare me for a system design interview",
  "What's the roadmap from junior to senior developer?",
  "Which companies are best for freshers in India?",
];

export const leaderboard = [
  { rank: 1, name: 'Riya Kapoor', score: 9800, badge: '🏆', role: 'ML Engineer' },
  { rank: 2, name: 'Arjun Dev', score: 9200, badge: '🥈', role: 'Full Stack' },
  { rank: 3, name: 'Meera Shah', score: 8750, badge: '🥉', role: 'Data Scientist' },
  { rank: 4, name: 'Alex Johnson', score: 3420, badge: '⭐', role: 'Frontend Dev', isUser: true },
  { rank: 5, name: 'Kiran Bose', score: 3100, badge: '', role: 'DevOps' },
  { rank: 6, name: 'Pooja Nair', score: 2900, badge: '', role: 'Mobile Dev' },
];
