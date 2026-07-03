import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authAPI, usersAPI } from '../services/api';

// ─── Daily Coding Challenge Pool (static — part of app logic, not "data") ───
export const dailyChallengePool = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Hash Maps', description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.', examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' }], testCases: [{ input: [[2,7,11,15], 9], expected: [0,1] }, { input: [[3,2,4], 6], expected: [1,2] }], jsRunner: (fn) => { const r = fn([2,7,11,15], 9); return Array.isArray(r) && r[0]===0 && r[1]===1; } },
  { id: 2, title: 'Valid Palindrome', difficulty: 'Easy', topic: 'Strings', description: 'A phrase is a palindrome if it reads the same forward and backward.', examples: [{ input: 's = "racecar"', output: 'true', explanation: 'racecar reversed is racecar' }], testCases: [{ input: ['racecar'], expected: true }, { input: ['hello'], expected: false }], jsRunner: (fn) => fn('racecar') === true && fn('hello') === false },
  { id: 3, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Sliding Window', description: 'Given an array prices, return the maximum profit from a single buy-sell transaction.', examples: [{ input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1, sell at 6' }], testCases: [{ input: [[7,1,5,3,6,4]], expected: 5 }], jsRunner: (fn) => fn([7,1,5,3,6,4]) === 5 },
  { id: 4, title: 'Valid Anagram', difficulty: 'Easy', topic: 'Strings', description: 'Given two strings s and t, return true if t is an anagram of s.', examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true', explanation: 'Same characters' }], testCases: [{ input: ['anagram','nagaram'], expected: true }], jsRunner: (fn) => fn('anagram','nagaram') === true },
  { id: 5, title: 'Contains Duplicate', difficulty: 'Easy', topic: 'Hash Sets', description: 'Return true if any value appears at least twice.', examples: [{ input: 'nums = [1,2,3,1]', output: 'true', explanation: '1 appears twice' }], testCases: [{ input: [[1,2,3,1]], expected: true }], jsRunner: (fn) => fn([1,2,3,1]) === true },
  { id: 6, title: 'Maximum Subarray', difficulty: 'Medium', topic: "Kadane's Algorithm", description: 'Find the subarray with the largest sum and return its sum.', examples: [{ input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: '[4,-1,2,1] has sum 6' }], testCases: [{ input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 }], jsRunner: (fn) => fn([-2,1,-3,4,-1,2,1,-5,4]) === 6 },
  { id: 7, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', description: 'How many distinct ways can you climb n steps (1 or 2 at a time)?', examples: [{ input: 'n = 5', output: '8', explanation: '8 distinct ways' }], testCases: [{ input: [5], expected: 8 }], jsRunner: (fn) => fn(5) === 8 },
  { id: 8, title: 'House Robber', difficulty: 'Medium', topic: 'Dynamic Programming', description: 'Determine the maximum amount you can rob without robbing adjacent houses.', examples: [{ input: 'nums = [2,7,9,3,1]', output: '12', explanation: 'Rob houses 0,2,4' }], testCases: [{ input: [[2,7,9,3,1]], expected: 12 }], jsRunner: (fn) => fn([2,7,9,3,1]) === 12 },
  { id: 9, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search', description: 'Given a sorted array and target, return the index if found, else -1.', examples: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 at index 4' }], testCases: [{ input: [[-1,0,3,5,9,12], 9], expected: 4 }], jsRunner: (fn) => fn([-1,0,3,5,9,12], 9) === 4 },
  { id: 10, title: 'Fibonacci Number', difficulty: 'Easy', topic: 'Recursion / DP', description: 'Given n, calculate F(n).', examples: [{ input: 'n = 10', output: '55', explanation: 'F(10) = 55' }], testCases: [{ input: [10], expected: 55 }], jsRunner: (fn) => fn(10) === 55 },
];

export const getTodayChallenge = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return dailyChallengePool[dayOfYear % dailyChallengePool.length];
};

const AppContext = createContext();

// Default user while loading (avoid blank renders)
const defaultUser = {
  id: null, name: 'Loading...', email: '', role: 'user',
  xp: 0, next_level_xp: 5000, streak: 0, level: 'Rising Star',
};
const defaultCandidate = {
  skills: [], certifications: [], education: { degree: '', college: '', cgpa: 0, year: '' },
  careerScore: 0, atsScore: 74, jobMatchPct: 68, interviewScore: 71, title: 'Developer',
};

export function AppProvider({ children }) {
  const queryClient = useQueryClient();

  const [token, setToken] = useState(() => localStorage.getItem('career_os_token') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('career_os_token'));
  const [user, setUser] = useState(defaultUser);
  const [candidate, setCandidate] = useState(defaultCandidate);
  const [notifications, setNotifications] = useState([]);
  const [activityFeed, setActivityFeed] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isFloatingCoachOpen, setIsFloatingCoachOpen] = useState(false);

  // Streak from local (persisted between sessions)
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('career_os_streak') || '0'));
  const [lastSolvedDate, setLastSolvedDate] = useState(() => localStorage.getItem('career_os_last_solved') || '');
  const [todaySolved, setTodaySolved] = useState(() => localStorage.getItem('career_os_last_solved') === new Date().toDateString());

  // Load /me on mount if authenticated
  useEffect(() => {
    if (!token) return;
    authAPI.getMe()
      .then(({ data }) => {
        setUser(data.user);
        if (data.candidate) {
          setCandidate({
            ...data.candidate,
            careerScore: data.candidate.score || 82,
            atsScore: 74,
            jobMatchPct: 68,
            interviewScore: 71,
            title: data.candidate.headline || 'Developer',
            education: {
              degree: data.candidate.degree,
              college: data.candidate.college,
              cgpa: data.candidate.cgpa,
              year: data.candidate.education_year,
            },
          });
        }
        setNotifications(data.notifications || []);
        setActivityFeed(data.activities || []);
        setUnreadCount((data.notifications || []).filter(n => !n.read).length);
      })
      .catch(() => {
        // Token might be expired
        logout();
      });
  }, [token]);

  const login = useCallback(async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem('career_os_token', data.access_token);
    setToken(data.access_token);
    setIsAuthenticated(true);
    // Now fetch full profile
    const { data: me } = await authAPI.getMe();
    setUser(me.user);
    if (me.candidate) {
      setCandidate({
        ...me.candidate,
        careerScore: me.candidate.score || 82,
        atsScore: 74,
        jobMatchPct: 68,
        interviewScore: 71,
        title: me.candidate.headline || 'Developer',
        education: {
          degree: me.candidate.degree,
          college: me.candidate.college,
          cgpa: me.candidate.cgpa,
          year: me.candidate.education_year,
        },
      });
    }
    setNotifications(me.notifications || []);
    setActivityFeed(me.activities || []);
    setUnreadCount((me.notifications || []).filter(n => !n.read).length);
  }, []);

  const register = useCallback(async (name, email, password) => {
    const { data } = await authAPI.register({ name, email, password });
    localStorage.setItem('career_os_token', data.access_token);
    setToken(data.access_token);
    setIsAuthenticated(true);
    const { data: me } = await authAPI.getMe();
    setUser(me.user);
    if (me.candidate) {
      setCandidate({
        ...me.candidate,
        careerScore: me.candidate.score || 82,
        atsScore: 74,
        jobMatchPct: 68,
        interviewScore: 71,
        title: me.candidate.headline || 'Developer',
        education: {
          degree: me.candidate.degree,
          college: me.candidate.college,
          cgpa: me.candidate.cgpa,
          year: me.candidate.education_year,
        },
      });
    }
    setNotifications(me.notifications || []);
    setActivityFeed(me.activities || []);
    setUnreadCount((me.notifications || []).filter(n => !n.read).length);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('career_os_token');
    setToken(null);
    setIsAuthenticated(false);
    setUser(defaultUser);
    setCandidate(defaultCandidate);
    setNotifications([]);
    setActivityFeed([]);
    setUnreadCount(0);
    queryClient.clear();
  }, [queryClient]);

  const markAllNotificationsAsRead = useCallback(() => {
    usersAPI.readAllNotifications().catch(() => {});
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  }, []);

  const markNotificationAsRead = useCallback((id) => {
    usersAPI.readNotification(id).catch(() => {});
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    setUnreadCount(prev => Math.max(0, prev - 1));
  }, []);

  const addNotification = useCallback((type, text) => {
    const newNotif = { id: Date.now(), type, text, time: 'Just now', read: false };
    setNotifications(prev => [newNotif, ...prev]);
    setUnreadCount(prev => prev + 1);
  }, []);

  const addActivity = useCallback((action, detail, icon = 'zap') => {
    const newAct = { id: Date.now(), action, detail, time: 'Just now', icon };
    setActivityFeed(prev => [newAct, ...prev]);
    // Fire-and-forget persist to backend
    if (token) {
      usersAPI.addActivity({ action, detail, icon }).catch(() => {});
    }
  }, [token]);

  const updateUserProfile = useCallback((updatedFields) => {
    setUser(prev => ({ ...prev, ...updatedFields }));
  }, []);

  const updateCandidateProfile = useCallback((updatedFields) => {
    setCandidate(prev => ({ ...prev, ...updatedFields }));
  }, []);

  const markChallengeComplete = useCallback(() => {
    const todayStr = new Date().toDateString();
    if (lastSolvedDate === todayStr) return;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const newStreak = lastSolvedDate === yesterday.toDateString() ? streak + 1 : 1;
    setStreak(newStreak);
    setLastSolvedDate(todayStr);
    setTodaySolved(true);
    localStorage.setItem('career_os_streak', String(newStreak));
    localStorage.setItem('career_os_last_solved', todayStr);
    addNotification('achievement', `Day ${newStreak} streak! Daily challenge solved!`);
    addActivity('Daily Challenge Solved', `Streak: ${newStreak} days`, 'zap');
  }, [lastSolvedDate, streak, addNotification, addActivity]);

  return (
    <AppContext.Provider value={{
      user: { ...user, ...candidate },
      candidate,
      notifications,
      activityFeed,
      isCommandPaletteOpen,
      setIsCommandPaletteOpen,
      isFloatingCoachOpen,
      setIsFloatingCoachOpen,
      unreadCount,
      isAuthenticated,
      token,
      login,
      register,
      logout,
      markAllNotificationsAsRead,
      markNotificationAsRead,
      addNotification,
      addActivity,
      updateUserProfile,
      updateCandidateProfile,
      streak,
      todaySolved,
      markChallengeComplete,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
