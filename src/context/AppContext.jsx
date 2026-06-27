import { createContext, useContext, useState, useEffect } from 'react';
import { user as initialUser, notifications as initialNotifications, activityFeed as initialActivity } from '../data/mockData';

// -------------------------------------------------------
// DAILY CODING CHALLENGE POOL (30 questions)
// -------------------------------------------------------
export const dailyChallengePool = [
  {
    id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Hash Maps',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' }],
    testCases: [{ input: [[2,7,11,15], 9], expected: [0,1] }, { input: [[3,2,4], 6], expected: [1,2] }],
    jsRunner: (fn) => { const r = fn([2,7,11,15], 9); return Array.isArray(r) && r[0]===0 && r[1]===1; }
  },
  {
    id: 2, title: 'Valid Palindrome', difficulty: 'Easy', topic: 'Strings',
    description: 'A phrase is a palindrome if it reads the same forward and backward. Given a string s, return true if it is a palindrome, false otherwise.',
    examples: [{ input: 's = "racecar"', output: 'true', explanation: 'racecar reversed is racecar' }],
    testCases: [{ input: ['racecar'], expected: true }, { input: ['hello'], expected: false }],
    jsRunner: (fn) => fn('racecar') === true && fn('hello') === false
  },
  {
    id: 3, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Sliding Window',
    description: 'Given an array prices where prices[i] is the price of a stock on day i, return the maximum profit you can achieve from a single buy-sell transaction.',
    examples: [{ input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy at 1, sell at 6 → profit = 5' }],
    testCases: [{ input: [[7,1,5,3,6,4]], expected: 5 }, { input: [[7,6,4,3,1]], expected: 0 }],
    jsRunner: (fn) => fn([7,1,5,3,6,4]) === 5
  },
  {
    id: 4, title: 'Valid Anagram', difficulty: 'Easy', topic: 'Strings / Sorting',
    description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
    examples: [{ input: 's = "anagram", t = "nagaram"', output: 'true', explanation: 'Both have the same characters' }],
    testCases: [{ input: ['anagram','nagaram'], expected: true }, { input: ['rat','car'], expected: false }],
    jsRunner: (fn) => fn('anagram','nagaram') === true && fn('rat','car') === false
  },
  {
    id: 5, title: 'Contains Duplicate', difficulty: 'Easy', topic: 'Hash Sets',
    description: 'Given an integer array nums, return true if any value appears at least twice in the array.',
    examples: [{ input: 'nums = [1,2,3,1]', output: 'true', explanation: '1 appears twice' }],
    testCases: [{ input: [[1,2,3,1]], expected: true }, { input: [[1,2,3,4]], expected: false }],
    jsRunner: (fn) => fn([1,2,3,1]) === true && fn([1,2,3,4]) === false
  },
  {
    id: 6, title: 'Maximum Subarray', difficulty: 'Medium', topic: "Kadane's Algorithm",
    description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.',
    examples: [{ input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'Subarray [4,-1,2,1] has sum 6' }],
    testCases: [{ input: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 }],
    jsRunner: (fn) => fn([-2,1,-3,4,-1,2,1,-5,4]) === 6
  },
  {
    id: 7, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming',
    description: 'You are climbing a staircase with n steps. Each time you can either climb 1 or 2 steps. How many distinct ways can you climb to the top?',
    examples: [{ input: 'n = 5', output: '8', explanation: 'There are 8 distinct ways' }],
    testCases: [{ input: [5], expected: 8 }, { input: [3], expected: 3 }],
    jsRunner: (fn) => fn(5) === 8 && fn(3) === 3
  },
  {
    id: 8, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked Lists',
    description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: 'Reversed pointer directions' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 9, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search',
    description: 'Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return -1.',
    examples: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists at index 4' }],
    testCases: [{ input: [[-1,0,3,5,9,12], 9], expected: 4 }],
    jsRunner: (fn) => fn([-1,0,3,5,9,12], 9) === 4
  },
  {
    id: 10, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked Lists',
    description: 'Merge two sorted linked lists and return it as a new sorted list.',
    examples: [{ input: 'l1 = [1,2,4], l2 = [1,3,4]', output: '[1,1,2,3,4,4]', explanation: 'Merged sorted order' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 11, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Sliding Window',
    description: 'Given a string s, find the length of the longest substring without repeating characters.',
    examples: [{ input: 's = "abcabcbb"', output: '3', explanation: '"abc" has length 3' }],
    testCases: [{ input: ['abcabcbb'], expected: 3 }],
    jsRunner: (fn) => fn('abcabcbb') === 3
  },
  {
    id: 12, title: 'Number of Islands', difficulty: 'Medium', topic: 'BFS / DFS / Graphs',
    description: 'Given an m x n 2D binary grid which represents a map of 1s (land) and 0s (water), return the number of islands.',
    examples: [{ input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: '2', explanation: '2 connected islands' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 13, title: 'Coin Change', difficulty: 'Medium', topic: 'Dynamic Programming',
    description: 'Given coins of different denominations and a total amount, find the fewest number of coins needed to make up that amount.',
    examples: [{ input: 'coins = [1,5,11], amount = 15', output: '3', explanation: '15 = 5+5+5' }],
    testCases: [{ input: [[1,5,11], 15], expected: 3 }],
    jsRunner: (fn) => fn([1,5,11], 15) === 3
  },
  {
    id: 14, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Prefix Products',
    description: 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all elements of nums except nums[i].',
    examples: [{ input: 'nums = [1,2,3,4]', output: '[24,12,8,6]', explanation: 'Product of all other elements' }],
    testCases: [{ input: [[1,2,3,4]], expected: [24,12,8,6] }],
    jsRunner: (fn) => JSON.stringify(fn([1,2,3,4])) === JSON.stringify([24,12,8,6])
  },
  {
    id: 15, title: 'Longest Common Prefix', difficulty: 'Easy', topic: 'Strings',
    description: 'Write a function to find the longest common prefix string amongst an array of strings.',
    examples: [{ input: 'strs = ["flower","flow","flight"]', output: '"fl"', explanation: 'fl is the common prefix' }],
    testCases: [{ input: [['flower','flow','flight']], expected: 'fl' }],
    jsRunner: (fn) => fn(['flower','flow','flight']) === 'fl'
  },
  {
    id: 16, title: 'Search Insert Position', difficulty: 'Easy', topic: 'Binary Search',
    description: 'Given a sorted array of distinct integers and a target value, return the index if found. If not, return the index where it would be inserted.',
    examples: [{ input: 'nums = [1,3,5,6], target = 5', output: '2', explanation: '5 is at index 2' }],
    testCases: [{ input: [[1,3,5,6], 5], expected: 2 }],
    jsRunner: (fn) => fn([1,3,5,6], 5) === 2
  },
  {
    id: 17, title: 'Roman to Integer', difficulty: 'Easy', topic: 'Strings / Hash Map',
    description: 'Given a roman numeral string s, convert it to an integer.',
    examples: [{ input: 's = "III"', output: '3', explanation: 'I+I+I = 3' }],
    testCases: [{ input: ['III'], expected: 3 }, { input: ['IX'], expected: 9 }],
    jsRunner: (fn) => fn('III') === 3 && fn('IX') === 9
  },
  {
    id: 18, title: 'Fibonacci Number', difficulty: 'Easy', topic: 'Recursion / DP',
    description: 'Given n, calculate F(n) where F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).',
    examples: [{ input: 'n = 10', output: '55', explanation: 'F(10) = 55' }],
    testCases: [{ input: [10], expected: 55 }, { input: [6], expected: 8 }],
    jsRunner: (fn) => fn(10) === 55 && fn(6) === 8
  },
  {
    id: 19, title: 'FizzBuzz', difficulty: 'Easy', topic: 'Simulation',
    description: 'Given an integer n, return a string array where: answer[i] = "FizzBuzz" if i divisible by 3 and 5, "Fizz" if by 3, "Buzz" if by 5, else the number as a string.',
    examples: [{ input: 'n = 5', output: '["1","2","Fizz","4","Buzz"]', explanation: 'Classic FizzBuzz pattern' }],
    testCases: [{ input: [5], expected: ['1','2','Fizz','4','Buzz'] }],
    jsRunner: (fn) => JSON.stringify(fn(5)) === JSON.stringify(['1','2','Fizz','4','Buzz'])
  },
  {
    id: 20, title: 'Move Zeroes', difficulty: 'Easy', topic: 'Two Pointers',
    description: 'Given an integer array nums, move all 0s to the end while maintaining the relative order of non-zero elements.',
    examples: [{ input: 'nums = [0,1,0,3,12]', output: '[1,3,12,0,0]', explanation: 'Zeroes moved to end' }],
    testCases: [{ input: [[0,1,0,3,12]], expected: [1,3,12,0,0] }],
    jsRunner: (fn) => { const a=[0,1,0,3,12]; fn(a); return JSON.stringify(a) === JSON.stringify([1,3,12,0,0]); }
  },
  {
    id: 21, title: 'Counting Bits', difficulty: 'Easy', topic: 'Bit Manipulation / DP',
    description: 'Given an integer n, return an array of length n+1 where ans[i] is the number of 1s in the binary representation of i.',
    examples: [{ input: 'n = 5', output: '[0,1,1,2,1,2]', explanation: 'Bits counted per number' }],
    testCases: [{ input: [5], expected: [0,1,1,2,1,2] }],
    jsRunner: (fn) => JSON.stringify(fn(5)) === JSON.stringify([0,1,1,2,1,2])
  },
  {
    id: 22, title: 'Missing Number', difficulty: 'Easy', topic: 'Bit Manipulation',
    description: 'Given an array nums containing n distinct numbers in [0, n], return the only number missing from the range.',
    examples: [{ input: 'nums = [3,0,1]', output: '2', explanation: '2 is missing from 0-3' }],
    testCases: [{ input: [[3,0,1]], expected: 2 }],
    jsRunner: (fn) => fn([3,0,1]) === 2
  },
  {
    id: 23, title: 'Reverse String', difficulty: 'Easy', topic: 'Two Pointers',
    description: 'Write a function that reverses a string in-place. The input is given as an array of characters.',
    examples: [{ input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]', explanation: 'Reversed in-place' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 24, title: 'First Bad Version', difficulty: 'Easy', topic: 'Binary Search',
    description: 'You have n versions [1..n] and you want to find the first bad version. Implement a solution using binary search.',
    examples: [{ input: 'n = 5, bad = 4', output: '4', explanation: 'Versions 4 and 5 are bad' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 25, title: 'House Robber', difficulty: 'Medium', topic: 'Dynamic Programming',
    description: 'Given an integer array nums where each element represents the amount of money in a house, determine the maximum amount you can rob without robbing adjacent houses.',
    examples: [{ input: 'nums = [2,7,9,3,1]', output: '12', explanation: 'Rob houses 0, 2, 4: 2+9+1=12' }],
    testCases: [{ input: [[2,7,9,3,1]], expected: 12 }],
    jsRunner: (fn) => fn([2,7,9,3,1]) === 12
  },
  {
    id: 26, title: 'Intersection of Two Arrays', difficulty: 'Easy', topic: 'Sets',
    description: 'Given two integer arrays nums1 and nums2, return an array of their intersection.',
    examples: [{ input: 'nums1 = [1,2,2,1], nums2 = [2,2]', output: '[2]', explanation: '2 is in both arrays' }],
    testCases: [{ input: [[1,2,2,1],[2,2]], expected: [2] }],
    jsRunner: (fn) => JSON.stringify(fn([1,2,2,1],[2,2]).sort()) === JSON.stringify([2])
  },
  {
    id: 27, title: 'Majority Element', difficulty: 'Easy', topic: "Boyer-Moore Voting",
    description: 'Given an array nums of size n, return the majority element (appears more than ⌊n/2⌋ times).',
    examples: [{ input: 'nums = [2,2,1,1,1,2,2]', output: '2', explanation: '2 appears 4 out of 7 times' }],
    testCases: [{ input: [[2,2,1,1,1,2,2]], expected: 2 }],
    jsRunner: (fn) => fn([2,2,1,1,1,2,2]) === 2
  },
  {
    id: 28, title: 'Power of Two', difficulty: 'Easy', topic: 'Bit Manipulation',
    description: 'Given an integer n, return true if it is a power of two. Otherwise, return false.',
    examples: [{ input: 'n = 16', output: 'true', explanation: '16 = 2^4' }],
    testCases: [{ input: [16], expected: true }, { input: [3], expected: false }],
    jsRunner: (fn) => fn(16) === true && fn(3) === false
  },
  {
    id: 29, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Intervals / Sorting',
    description: 'Given an array of intervals, merge all overlapping intervals, and return an array of the non-overlapping intervals.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10]]', output: '[[1,6],[8,10]]', explanation: '[1,3] and [2,6] overlap → [1,6]' }],
    testCases: [],
    jsRunner: null
  },
  {
    id: 30, title: 'Spiral Matrix', difficulty: 'Medium', topic: 'Matrix Traversal',
    description: 'Given an m x n matrix, return all elements of the matrix in spiral order.',
    examples: [{ input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[1,2,3,6,9,8,7,4,5]', explanation: 'Spiral traversal order' }],
    testCases: [],
    jsRunner: null
  }
];

// Helper: get today's challenge deterministically
export const getTodayChallenge = () => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return dailyChallengePool[dayOfYear % dailyChallengePool.length];
};

const AppContext = createContext();

const dailyPool = [
  { type: 'match', text: 'New job match: Full Stack Developer @ Stripe (94%)' },
  { type: 'insight', text: 'Stripe is looking for TypeScript specialists with AWS skills' },
  { type: 'match', text: 'New job match: Frontend Engineer @ Netflix (89%)' },
  { type: 'insight', text: 'Netflix added 4 new roles matching your React/TypeScript profile' },
  { type: 'tip', text: 'Optimize your project bullet points with metrics to boost your ATS score' },
  { type: 'match', text: 'New job match: SDE II @ Amazon (88%)' },
  { type: 'insight', text: 'Amazon hiring managers in Bangalore are reviewing React candidates today' },
  { type: 'achievement', text: 'New Daily Quest: Practice Voice Behavioral mode to maintain your streak!' }
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('career_os_user');
    return stored ? JSON.parse(stored) : initialUser;
  });

  // ---- Streak & daily challenge state ----
  const [streak, setStreak] = useState(() => {
    const s = localStorage.getItem('career_os_streak');
    return s ? parseInt(s, 10) : 0;
  });
  const [lastSolvedDate, setLastSolvedDate] = useState(() => {
    return localStorage.getItem('career_os_last_solved') || '';
  });
  const [todaySolved, setTodaySolved] = useState(() => {
    return localStorage.getItem('career_os_last_solved') === new Date().toDateString();
  });

  const markChallengeComplete = () => {
    const todayStr = new Date().toDateString();
    if (lastSolvedDate === todayStr) return; // already solved today
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const newStreak = lastSolvedDate === yesterday.toDateString() ? streak + 1 : 1;
    setStreak(newStreak);
    setLastSolvedDate(todayStr);
    setTodaySolved(true);
    localStorage.setItem('career_os_streak', newStreak);
    localStorage.setItem('career_os_last_solved', todayStr);
    addNotification('achievement', `🔥 Day ${newStreak} streak! Daily challenge solved!`);
    addActivity('Daily Challenge Solved', `Streak: ${newStreak} days 🔥`, 'zap');
  };

  const [notifications, setNotifications] = useState(() => {
    const stored = localStorage.getItem('career_os_notifications');
    return stored ? JSON.parse(stored) : initialNotifications;
  });

  const [activityFeed, setActivityFeed] = useState(() => {
    const stored = localStorage.getItem('career_os_activity');
    return stored ? JSON.parse(stored) : initialActivity;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('career_os_isAuthenticated') === 'true';
  });

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isFloatingCoachOpen, setIsFloatingCoachOpen] = useState(false);

  const [unreadCount, setUnreadCount] = useState(0);

  // Sync unreadCount with notifications state
  useEffect(() => {
    setUnreadCount(notifications.filter(n => !n.read).length);
    localStorage.setItem('career_os_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Sync user state
  useEffect(() => {
    localStorage.setItem('career_os_user', JSON.stringify(user));
  }, [user]);

  // Sync activityFeed state
  useEffect(() => {
    localStorage.setItem('career_os_activity', JSON.stringify(activityFeed));
  }, [activityFeed]);

  // Generate Daily Notifications
  useEffect(() => {
    const todayStr = new Date().toDateString();
    const lastNotifDate = localStorage.getItem('career_os_last_notif_date');

    if (lastNotifDate !== todayStr) {
      const dateHash = new Date().getDate() % dailyPool.length;
      const selectedNotif = dailyPool[dateHash];

      const newNotif = {
        id: Date.now(),
        type: selectedNotif.type,
        text: selectedNotif.text,
        time: 'Today',
        read: false,
      };

      setNotifications(prev => {
        if (prev.some(n => n.text === newNotif.text)) return prev;
        return [newNotif, ...prev];
      });

      localStorage.setItem('career_os_last_notif_date', todayStr);
    }
  }, []);

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addNotification = (type, text) => {
    const newNotif = {
      id: Date.now(),
      type,
      text,
      time: 'Just now',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addActivity = (action, detail, icon = 'zap') => {
    const newAct = {
      id: Date.now(),
      action,
      detail,
      time: 'Just now',
      icon,
    };
    setActivityFeed(prev => [newAct, ...prev]);
  };

  const updateUserProfile = (updatedFields) => {
    setUser(prev => ({ ...prev, ...updatedFields }));
  };

  const login = (email, password) => {
    setIsAuthenticated(true);
    localStorage.setItem('career_os_isAuthenticated', 'true');
    // Ensure we trigger active activity log
    addActivity('User Login', `Logged in as ${user.name}`);
    addNotification('achievement', `Welcome back, ${user.name}!`);
  };

  const register = (name, email, password) => {
    setIsAuthenticated(true);
    localStorage.setItem('career_os_isAuthenticated', 'true');
    setUser(prev => ({ ...prev, name }));
    addActivity('User Registration', `Registered and logged in as ${name}`);
    addNotification('achievement', `Welcome to CareerOS, ${name}!`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('career_os_isAuthenticated', 'false');
  };

  return (
    <AppContext.Provider value={{
      user,
      notifications,
      activityFeed,
      isCommandPaletteOpen,
      setIsCommandPaletteOpen,
      isFloatingCoachOpen,
      setIsFloatingCoachOpen,
      unreadCount,
      isAuthenticated,
      login,
      register,
      logout,
      markAllNotificationsAsRead,
      markNotificationAsRead,
      addNotification,
      addActivity,
      updateUserProfile,
      streak,
      todaySolved,
      markChallengeComplete,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
